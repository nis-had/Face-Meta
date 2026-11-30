import { NormalizedPoint } from "@/types/skin";

export type QualityIssue =
  | "no_face"
  | "multiple_faces"
  | "too_dark"
  | "too_bright"
  | "blurry"
  | "move_closer"
  | "look_straight"
  | "occluded"
  | "ok";

export interface QualityReport {
  status: QualityIssue;
  guidanceLabel: string;
  detailedMessage: string;
  ovalState: "default" | "warning" | "ready";
  brightness: number;
  sharpness: number;
  faceCoverage: number;
}

export function evaluateFrameQuality(
  imageData: ImageData,
  facesLandmarks: NormalizedPoint[][]
): QualityReport {
  if (!facesLandmarks || facesLandmarks.length === 0) {
    return {
      status: "no_face",
      guidanceLabel: "Center your face",
      detailedMessage:
        "We couldn't find a face in the frame. Position your face inside the oval in even light.",
      ovalState: "default",
      brightness: 0,
      sharpness: 0,
      faceCoverage: 0,
    };
  }

  if (facesLandmarks.length > 1) {
    return {
      status: "multiple_faces",
      guidanceLabel: "One face only",
      detailedMessage:
        "We spotted more than one person in the frame. Please step into frame alone for an accurate reading.",
      ovalState: "warning",
      brightness: 0,
      sharpness: 0,
      faceCoverage: 0,
    };
  }

  const landmarks = facesLandmarks[0];
  let minX = 1,
    maxX = 0,
    minY = 1,
    maxY = 0;
  for (const pt of landmarks) {
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.y > maxY) maxY = pt.y;
  }

  const faceWidth = Math.max(0.01, maxX - minX);
  const faceHeight = Math.max(0.01, maxY - minY);
  const faceCoverage = faceWidth * faceHeight;

  const noseTip = landmarks[1] || landmarks[4];
  const leftEdge = landmarks[234] || { x: minX, y: 0.5 };
  const rightEdge = landmarks[454] || { x: maxX, y: 0.5 };
  if (noseTip) {
    const leftDist = Math.abs(noseTip.x - leftEdge.x);
    const rightDist = Math.abs(rightEdge.x - noseTip.x);
    const ratio = leftDist / Math.max(0.01, rightDist);
    if (ratio < 0.52 || ratio > 1.9) {
      return {
        status: "look_straight",
        guidanceLabel: "Look straight",
        detailedMessage:
          "Turn gently toward the camera so both cheeks are evenly visible.",
        ovalState: "warning",
        brightness: 120,
        sharpness: 100,
        faceCoverage,
      };
    }
  }

  const { width, height, data } = imageData;
  const x0 = Math.max(1, Math.floor(minX * width));
  const x1 = Math.min(width - 2, Math.floor(maxX * width));
  const y0 = Math.max(1, Math.floor(minY * height));
  const y1 = Math.min(height - 2, Math.floor(maxY * height));

  let lumaSum = 0;
  let laplacianSum = 0;
  let laplacianSqSum = 0;
  let count = 0;
  let darkEyePixels = 0;
  let eyeSamples = 0;

  const step = Math.max(1, Math.floor((x1 - x0) / 64));

  const getLuma = (px: number, py: number) => {
    const idx = (py * width + px) * 4;
    return 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
  };

  for (let y = y0; y < y1; y += step) {
    const relY = (y - y0) / Math.max(1, y1 - y0);
    for (let x = x0; x < x1; x += step) {
      const c = getLuma(x, y);
      lumaSum += c;

      const lap =
        getLuma(x - 1, y) +
        getLuma(x + 1, y) +
        getLuma(x, y - 1) +
        getLuma(x, y + 1) -
        4 * c;
      laplacianSum += lap;
      laplacianSqSum += lap * lap;
      count++;

      if (relY > 0.26 && relY < 0.44) {
        eyeSamples++;
        if (c < 32) darkEyePixels++;
      }
    }
  }

  const avgBrightness = count > 0 ? lumaSum / count : 0;
  const meanLap = count > 0 ? laplacianSum / count : 0;
  const sharpnessVariance =
    count > 0 ? laplacianSqSum / count - meanLap * meanLap : 0;

  if (avgBrightness < 58) {
    return {
      status: "too_dark",
      guidanceLabel: "More light",
      detailedMessage:
        "We couldn't read that photo clearly because the lighting is dim. Try facing a window or brighter light?",
      ovalState: "warning",
      brightness: avgBrightness,
      sharpness: sharpnessVariance,
      faceCoverage,
    };
  }

  if (faceHeight < 0.34 || faceWidth < 0.22) {
    return {
      status: "move_closer",
      guidanceLabel: "Move closer",
      detailedMessage:
        "Move a little closer so your face fills most of the oval guide.",
      ovalState: "warning",
      brightness: avgBrightness,
      sharpness: sharpnessVariance,
      faceCoverage,
    };
  }

  if (eyeSamples > 15 && darkEyePixels / eyeSamples > 0.62) {
    return {
      status: "occluded",
      guidanceLabel: "Uncover face",
      detailedMessage:
        "It looks like glasses or shadows are covering part of your face. Please remove sunglasses and try again.",
      ovalState: "warning",
      brightness: avgBrightness,
      sharpness: sharpnessVariance,
      faceCoverage,
    };
  }

  if (sharpnessVariance < 42) {
    return {
      status: "blurry",
      guidanceLabel: "Hold still",
      detailedMessage:
        "That frame came out a little soft. Hold steady for a moment and let the camera focus.",
      ovalState: "warning",
      brightness: avgBrightness,
      sharpness: sharpnessVariance,
      faceCoverage,
    };
  }

  return {
    status: "ok",
    guidanceLabel: "Hold still — ready",
    detailedMessage: "Lighting and framing look clear.",
    ovalState: "ready",
    brightness: avgBrightness,
    sharpness: sharpnessVariance,
    faceCoverage,
  };
}