"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  ImagePlus,
  RefreshCw,
  Sun,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { evaluateFrameQuality, QualityReport } from "@/lib/quality";
import { analyzeSkin } from "@/lib/analyzer";
import { useScanStore } from "@/store/useScanStore";
import { NormalizedPoint } from "@/types/skin";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

type ScannerPhase =
  | "pre_permission"
  | "requesting_camera"
  | "live_camera"
  | "permission_denied"
  | "no_camera"
  | "quality_rejected"
  | "analysing"
  | "error";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function ScannerViewport() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();

  const consent = useScanStore((s) => s.consent);
  const setAnalysis = useScanStore((s) => s.setAnalysis);
  const setPreviewImageUrl = useScanStore((s) => s.setPreviewImageUrl);
  const showToast = useScanStore((s) => s.showToast);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<any>(null);
  const rafRef = useRef<number | null>(null);

  const [phase, setPhase] = useState<ScannerPhase>("pre_permission");
  const [modelLoading, setModelLoading] = useState(false);
  const [analysingLabel, setAnalysingLabel] = useState("Checking image quality");
  const [errorDetail, setErrorDetail] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  const [quality, setQuality] = useState<QualityReport>({
    status: "no_face",
    guidanceLabel: "Center your face",
    detailedMessage: "Position your face inside the oval guide.",
    ovalState: "default",
    brightness: 0,
    sharpness: 0,
    faceCoverage: 0,
  });

  const ensureLandmarker = useCallback(async () => {
    if (landmarkerRef.current) return landmarkerRef.current;
    setModelLoading(true);
    try {
      const vision = await import("@mediapipe/tasks-vision");
      const fileset = await vision.FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
      );
      const landmarker = await vision.FaceLandmarker.createFromOptions(
        fileset,
        {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "IMAGE",
          numFaces: 2,
          outputFaceBlendshapes: false,
        }
      );
      landmarkerRef.current = landmarker;
      return landmarker;
    } finally {
      setModelLoading(false);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  useEffect(() => {
    if (phase !== "live_camera") return;
    let active = true;
    let lastCheck = 0;

    const tick = async (now: number) => {
      if (!active) return;
      if (now - lastCheck > 320 && videoRef.current && canvasRef.current) {
        lastCheck = now;
        const video = videoRef.current;
        if (video.readyState >= 2 && video.videoWidth > 0) {
          const canvas = canvasRef.current;
          const targetW = 360;
          const targetH = Math.round(
            (video.videoHeight / video.videoWidth) * targetW
          );
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (ctx) {
            ctx.drawImage(video, 0, 0, targetW, targetH);
            const imgData = ctx.getImageData(0, 0, targetW, targetH);
            try {
              const lm = await ensureLandmarker();
              const detected = lm.detect(canvas);
              const faces: NormalizedPoint[][] = detected?.faceLandmarks || [];
              const report = evaluateFrameQuality(imgData, faces);
              if (active) setQuality(report);
            } catch {}
          }
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      active = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [phase, ensureLandmarker]);

  const startCamera = async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setPhase("no_camera");
      setErrorDetail(
        "We couldn't find an available camera on this browser. You can upload a clear photo instead."
      );
      return;
    }

    setPhase("requesting_camera");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setPhase("live_camera");

      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
      ensureLandmarker().catch(() => {});
    } catch (err: any) {
      if (
        err?.name === "NotAllowedError" ||
        err?.name === "PermissionDeniedError"
      ) {
        setPhase("permission_denied");
        setErrorDetail(
          "Camera access is turned off in your browser settings. Enable camera permissions or upload a photo from your gallery."
        );
      } else {
        setPhase("no_camera");
        setErrorDetail(
          "No working camera was detected. Upload a JPG, PNG, or WebP photo to continue."
        );
      }
    }
  };

  const processCanvasForAnalysis = async (
    sourceCanvas: HTMLCanvasElement,
    objectUrlForPreview?: string
  ) => {
    setPhase("analysing");
    setAnalysingLabel("Checking image quality");

    try {
      const ctx = sourceCanvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas unavailable");

      const imgData = ctx.getImageData(
        0,
        0,
        sourceCanvas.width,
        sourceCanvas.height
      );
      const landmarker = await ensureLandmarker();
      const detection = landmarker.detect(sourceCanvas);
      const faces: NormalizedPoint[][] = detection?.faceLandmarks || [];

      const report = evaluateFrameQuality(imgData, faces);
      if (report.status !== "ok") {
        stopCamera();
        setQuality(report);
        setErrorDetail(report.detailedMessage);
        setPhase("quality_rejected");
        return;
      }

      setAnalysingLabel("Analysing skin");
      await new Promise((r) => setTimeout(r, 650));

      const dataUrl =
        process.env.NEXT_PUBLIC_ENABLE_SERVER_VISION === "true"
          ? sourceCanvas.toDataURL("image/jpeg", 0.85)
          : undefined;

      const result = await analyzeSkin(imgData, faces[0], {
        useServerVision: true,
        imageDataUrl: dataUrl,
      });

      if (consent.storeImages && objectUrlForPreview) {
        setPreviewImageUrl(objectUrlForPreview);
      } else {
        setPreviewImageUrl(null);
      }

      stopCamera();
      setAnalysis(result);
      router.push("/results");
    } catch {
      stopCamera();
      setPhase("error");
      setErrorDetail(
        "We couldn't read that photo clearly. Let's try that again in steady, even light."
      );
    }
  };

  const handleCaptureShutter = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const captureCanvas = document.createElement("canvas");
    const maxDim = 720;
    const scale = Math.min(1, maxDim / Math.max(video.videoWidth, video.videoHeight));
    captureCanvas.width = Math.round(video.videoWidth * scale);
    captureCanvas.height = Math.round(video.videoHeight * scale);
    const ctx = captureCanvas.getContext("2d");
    if (!ctx) return;

    ctx.translate(captureCanvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, captureCanvas.width, captureCanvas.height);

    let previewUrl: string | undefined;
    if (consent.storeImages) {
      previewUrl = captureCanvas.toDataURL("image/jpeg", 0.85);
    }

    await processCanvasForAnalysis(captureCanvas, previewUrl);
  };

  const handleFileUpload = async (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      showToast("Please choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      showToast("Image must be under 10 MB.");
      return;
    }

    stopCamera();
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      const maxDim = 720;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      await processCanvasForAnalysis(
        canvas,
        consent.storeImages ? objectUrl : undefined
      );
      if (!consent.storeImages) {
        URL.revokeObjectURL(objectUrl);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setPhase("error");
      setErrorDetail("We couldn't open that image file. Try another photo?");
    };
    img.src = objectUrl;
  };

  const ovalStrokeClass =
    quality.ovalState === "ready"
      ? "stroke-forest-700"
      : quality.ovalState === "warning"
      ? "stroke-amber-500"
      : "stroke-sage-400";

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFileUpload(file);
      }}
      className={`mx-auto max-w-2xl rounded-card border bg-white p-6 transition-colors sm:p-8 ${
        isDragging ? "border-forest-700 bg-sage-100/30" : "border-hairline"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        aria-label="Upload face photo"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFileUpload(file);
        }}
      />
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      {phase === "pre_permission" && (
        <div className="space-y-6">
          <div>
            <p className="text-label uppercase text-ink-600">
              Step 1 · Camera or Upload
            </p>
            <h1 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
              Prepare for a clear scan.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-600">
              We use your camera strictly to frame your face in real time. No
              video is recorded or transmitted.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-control border border-hairline bg-ivory-100/60 p-4 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <Sun size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-forest-700" />
              <div>
                <p className="text-sm font-medium text-charcoal-900">Even daylight</p>
                <p className="text-xs text-ink-600">Face a window; avoid harsh overhead shadows.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Camera size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-forest-700" />
              <div>
                <p className="text-sm font-medium text-charcoal-900">Bare, clean skin</p>
                <p className="text-xs text-ink-600">Remove glasses and pull hair back from forehead.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ImagePlus size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-forest-700" />
              <div>
                <p className="text-sm font-medium text-charcoal-900">Or upload a photo</p>
                <p className="text-xs text-ink-600">Drag & drop JPG, PNG, or WebP up to 10 MB.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={startCamera}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 transition-colors duration-150 hover:bg-forest-800"
            >
              <Camera size={18} strokeWidth={1.5} />
              <span>Enable camera</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-control border border-forest-700 bg-white px-6 py-3 text-base font-medium text-forest-700 transition-colors duration-150 hover:bg-sage-100/50"
            >
              <ImagePlus size={18} strokeWidth={1.5} />
              <span>Upload photo instead</span>
            </button>
          </div>
        </div>
      )}

      {phase === "requesting_camera" && (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[340px] flex-col items-center justify-center text-center"
        >
          <Loader2
            size={28}
            strokeWidth={1.5}
            className="animate-spin text-forest-700"
          />
          <p className="mt-4 font-editorial text-xl text-charcoal-900">
            Opening camera…
          </p>
          <p className="mt-1 text-sm text-ink-600">
            Please allow camera access in your browser prompt.
          </p>
        </div>
      )}

      {phase === "live_camera" && (
        <div className="space-y-4">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-card border border-hairline bg-charcoal-900 sm:aspect-[4/3]">
            <video
              ref={videoRef}
              playsInline
              muted
              className="h-full w-full -scale-x-100 object-cover"
            />

            <div
              role="status"
              aria-live="polite"
              className="absolute left-1/2 top-4 z-10 -translate-x-1/2"
            >
              <div className="rounded-chip border border-hairline bg-ivory-100/95 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-charcoal-900 shadow-elevation-1">
                {modelLoading ? "Loading guide…" : quality.guidanceLabel}
              </div>
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 300 400"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <ellipse
                cx="150"
                cy="200"
                rx="96"
                ry="136"
                fill="none"
                strokeWidth="2"
                className={`transition-colors duration-200 ${ovalStrokeClass}`}
              />
            </svg>
          </div>

          <div className="grid grid-cols-3 items-center pt-2">
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload photo from gallery"
                className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-control border border-hairline bg-ivory-100 text-charcoal-900 transition-colors hover:border-forest-700"
              >
                <ImagePlus size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleCaptureShutter}
                aria-label="Capture skin scan photo"
                className="group relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-forest-700 bg-ivory-100 p-1 transition-colors active:bg-sage-100"
              >
                <span className="h-full w-full rounded-full bg-forest-700 transition-colors group-hover:bg-forest-800" />
              </button>
            </div>

            <div className="flex justify-end">
              <span className="text-right text-xs text-ink-600">
                {quality.ovalState === "ready" ? "Ready" : "Adjust framing"}
              </span>
            </div>
          </div>
        </div>
      )}

      {phase === "analysing" && (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[360px] flex-col items-center justify-center py-8 text-center"
        >
          <div className="relative flex h-64 w-48 items-center justify-center overflow-hidden rounded-[96px] border-2 border-forest-700 bg-sage-100/40">
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                initial={{ y: -110 }}
                animate={{ y: 110 }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 1.4,
                  ease: EDITORIAL_EASE_OUT,
                }}
                className="h-[1px] w-full bg-forest-700"
              />
            )}
          </div>

          <p className="mt-6 font-editorial text-2xl text-charcoal-900">
            {analysingLabel}
          </p>
          <p className="mt-2 text-sm text-ink-600">
            Processing locally in browser memory…
          </p>
        </div>
      )}

      {(phase === "permission_denied" ||
        phase === "no_camera" ||
        phase === "quality_rejected" ||
        phase === "error") && (
        <div
          role="alert"
          aria-live="assertive"
          className="space-y-6 py-4"
        >
          <div className="flex items-start gap-3 rounded-control border border-hairline bg-ivory-100 p-4">
            <AlertCircle
              size={20}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0 text-terracotta-600"
            />
            <div>
              <p className="text-label uppercase text-terracotta-600">
                {phase === "permission_denied"
                  ? "Camera Access Needed"
                  : phase === "no_camera"
                  ? "No Camera Detected"
                  : "Let’s Try That Again"}
              </p>
              <p className="mt-1 text-base leading-relaxed text-charcoal-900">
                {errorDetail}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {phase !== "no_camera" && (
              <button
                type="button"
                onClick={startCamera}
                className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-control bg-forest-700 px-5 py-3 text-base font-medium text-ivory-100 transition-colors hover:bg-forest-800"
              >
                <RefreshCw size={16} strokeWidth={1.5} />
                <span>Retake with camera</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-control border border-forest-700 bg-white px-5 py-3 text-base font-medium text-forest-700 transition-colors hover:bg-sage-100/50"
            >
              <ImagePlus size={16} strokeWidth={1.5} />
              <span>Upload a photo</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}