import {
  ConcernFinding,
  FaceRegion,
  NormalizedPoint,
  Severity,
  SkinAnalysisResult,
  SkinType,
} from "@/types/skin";

interface RegionStats {
  specularRatio: number;
  aStarMean: number;
  textureVariance: number;
  toneVariance: number;
  redBlobRatio: number;
}

function rgbToLabAStar(r: number, g: number, b: number): number {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const linearize = (v: number) =>
    v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92;

  const rl = linearize(rn);
  const gl = linearize(gn);
  const bl = linearize(bn);

  const x = (rl * 0.4124 + gl * 0.3576 + bl * 0.1805) / 0.95047;
  const y = (rl * 0.2126 + gl * 0.7152 + bl * 0.0722) / 1.0;

  const f = (t: number) =>
    t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;

  return 500 * (f(x) - f(y));
}

function severityFromScore(score: number): Severity {
  if (score < 0.24) return "none";
  if (score < 0.48) return "mild";
  if (score < 0.74) return "moderate";
  return "high";
}

function sampleRegion(
  imageData: ImageData,
  centerX: number,
  centerY: number,
  radiusX: number,
  radiusY: number
): RegionStats {
  const { width, height, data } = imageData;
  const x0 = Math.max(1, Math.floor((centerX - radiusX) * width));
  const x1 = Math.min(width - 2, Math.floor((centerX + radiusX) * width));
  const y0 = Math.max(1, Math.floor((centerY - radiusY) * height));
  const y1 = Math.min(height - 2, Math.floor((centerY + radiusY) * height));

  let count = 0;
  let specularCount = 0;
  let aStarSum = 0;
  let lumaSum = 0;
  let lumaSqSum = 0;
  let edgeDiffSum = 0;
  const aValues: number[] = [];

  for (let y = y0; y <= y1; y += 2) {
    for (let x = x0; x <= x1; x += 2) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const saturation = maxC > 0 ? (maxC - minC) / maxC : 0;

      if (luma > 205 && saturation < 0.26) {
        specularCount++;
      }

      const aStar = rgbToLabAStar(r, g, b);
      aStarSum += aStar;
      aValues.push(aStar);

      lumaSum += luma;
      lumaSqSum += luma * luma;

      const rightIdx = (y * width + (x + 1)) * 4;
      const rightLuma =
        0.299 * data[rightIdx] +
        0.587 * data[rightIdx + 1] +
        0.114 * data[rightIdx + 2];
      edgeDiffSum += Math.abs(luma - rightLuma);

      count++;
    }
  }

  if (count === 0) {
    return {
      specularRatio: 0,
      aStarMean: 8,
      textureVariance: 0,
      toneVariance: 0,
      redBlobRatio: 0,
    };
  }

  const aStarMean = aStarSum / count;
  const lumaMean = lumaSum / count;
  const toneVariance = Math.sqrt(
    Math.max(0, lumaSqSum / count - lumaMean * lumaMean)
  );
  const textureVariance = edgeDiffSum / count;

  let redBlobs = 0;
  for (const aVal of aValues) {
    if (aVal - aStarMean > 6.5) {
      redBlobs++;
    }
  }

  return {
    specularRatio: specularCount / count,
    aStarMean,
    textureVariance,
    toneVariance,
    redBlobRatio: redBlobs / count,
  };
}

export async function analyzeSkin(
  image: ImageData,
  landmarks: NormalizedPoint[],
  options: { useServerVision?: boolean; imageDataUrl?: string } = {}
): Promise<SkinAnalysisResult> {
  if (
    options.useServerVision &&
    process.env.NEXT_PUBLIC_ENABLE_SERVER_VISION === "true" &&
    options.imageDataUrl
  ) {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: options.imageDataUrl }),
    });
    if (res.ok) {
      return (await res.json()) as SkinAnalysisResult;
    }
  }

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

  const w = Math.max(0.1, maxX - minX);
  const h = Math.max(0.1, maxY - minY);
  const cx = (minX + maxX) / 2;

  const zoneCenters: Record<FaceRegion, { x: number; y: number; rx: number; ry: number }> = {
    forehead: { x: cx, y: minY + h * 0.2, rx: w * 0.22, ry: h * 0.08 },
    left_cheek: { x: minX + w * 0.27, y: minY + h * 0.56, rx: w * 0.13, ry: h * 0.11 },
    right_cheek: { x: maxX - w * 0.27, y: minY + h * 0.56, rx: w * 0.13, ry: h * 0.11 },
    nose: { x: cx, y: minY + h * 0.52, rx: w * 0.08, ry: h * 0.11 },
    chin: { x: cx, y: maxY - h * 0.14, rx: w * 0.14, ry: h * 0.07 },
  };

  const regionMetrics: Record<FaceRegion, RegionStats> = {
    forehead: sampleRegion(image, zoneCenters.forehead.x, zoneCenters.forehead.y, zoneCenters.forehead.rx, zoneCenters.forehead.ry),
    left_cheek: sampleRegion(image, zoneCenters.left_cheek.x, zoneCenters.left_cheek.y, zoneCenters.left_cheek.rx, zoneCenters.left_cheek.ry),
    right_cheek: sampleRegion(image, zoneCenters.right_cheek.x, zoneCenters.right_cheek.y, zoneCenters.right_cheek.rx, zoneCenters.right_cheek.ry),
    nose: sampleRegion(image, zoneCenters.nose.x, zoneCenters.nose.y, zoneCenters.nose.rx, zoneCenters.nose.ry),
    chin: sampleRegion(image, zoneCenters.chin.x, zoneCenters.chin.y, zoneCenters.chin.rx, zoneCenters.chin.ry),
  };

  const regions = Object.keys(regionMetrics) as FaceRegion[];

  const oilScores = regions.map((r) => ({
    region: r,
    val: Math.min(1, regionMetrics[r].specularRatio * 4.2),
  }));
  const redScores = regions.map((r) => ({
    region: r,
    val: Math.min(1, Math.max(0, (regionMetrics[r].aStarMean - 9.5) / 14)),
  }));
  const dryScores = regions.map((r) => ({
    region: r,
    val: Math.min(
      1,
      Math.max(0, (regionMetrics[r].textureVariance - 4.5) / 14) *
        (1 - regionMetrics[r].specularRatio * 2)
    ),
  }));
  const toneScores = regions.map((r) => ({
    region: r,
    val: Math.min(1, Math.max(0, (regionMetrics[r].toneVariance - 11) / 22)),
  }));
  const acneScores = regions.map((r) => ({
    region: r,
    val: Math.min(1, regionMetrics[r].redBlobRatio * 9.5),
  }));

  const buildFinding = (
    id: ConcernFinding["id"],
    scores: { region: FaceRegion; val: number }[],
    copyMap: Record<Severity, string>
  ): ConcernFinding => {
    const sorted = [...scores].sort((a, b) => b.val - a.val);
    const peak = (sorted[0].val + sorted[1].val) / 2;
    const severity = severityFromScore(peak);
    const activeRegions = sorted
      .filter((s) => s.val >= 0.25)
      .slice(0, 3)
      .map((s) => s.region);

    const spread = Math.abs(sorted[0].val - sorted[4].val);
    const confidence = Number(
      Math.min(0.93, Math.max(0.56, 0.72 + spread * 0.22)).toFixed(2)
    );

    return {
      id,
      severity,
      confidence,
      regions: activeRegions.length ? activeRegions : [sorted[0].region],
      note: copyMap[severity],
    };
  };

  const concerns: ConcernFinding[] = [
    buildFinding("oiliness", oilScores, {
      none: "Surface shine looks balanced across your zones.",
      mild: "Your skin shows a subtle, healthy sheen along the T-zone.",
      moderate: "Your skin looks on the oily side right now, especially through the T-zone.",
      high: "Noticeable surface shine is present across your T-zone and central face.",
    }),
    buildFinding("dryness", dryScores, {
      none: "Surface texture appears smooth and well-hydrated.",
      mild: "Slight surface dryness is visible along the outer cheeks.",
      moderate: "Your cheeks show moderate dryness and fine surface texture.",
      high: "We noticed pronounced dryness that would benefit from rich barrier lipids.",
    }),
    buildFinding("redness", redScores, {
      none: "Skin tone looks calm with minimal visible flush.",
      mild: "A touch of warmth is visible across the cheeks or nose.",
      moderate: "Moderate visible redness appears across your cheeks.",
      high: "Widespread surface redness is visible; gentle, fragrance-free care is recommended.",
    }),
    buildFinding("uneven_tone", toneScores, {
      none: "Overall tone appears consistent from forehead to chin.",
      mild: "Minor tone variation is visible across sun-exposed areas.",
      moderate: "Moderate uneven tone is present across the cheeks and forehead.",
      high: "Distinct areas of uneven tone are visible; daily SPF 30+ is essential.",
    }),
    buildFinding("acne", acneScores, {
      none: "Pores and surface texture look clear.",
      mild: "A few small localized blemishes are visible.",
      moderate: "We noticed moderate breakouts concentrated in congestion-prone zones.",
      high: "We noticed a lot of breakouts. A dermatologist can help if this is bothering you.",
    }),
  ];

  const oilAvg = oilScores.reduce((a, b) => a + b.val, 0) / 5;
  const dryAvg = dryScores.reduce((a, b) => a + b.val, 0) / 5;
  const redAvg = redScores.reduce((a, b) => a + b.val, 0) / 5;

  let skinType: SkinType = "balanced";
  if (redAvg > 0.55) skinType = "sensitive";
  else if (oilAvg > 0.45 && dryAvg > 0.35) skinType = "combination";
  else if (oilAvg > 0.42) skinType = "oily";
  else if (dryAvg > 0.4) skinType = "dry";
  else if (oilScores[0].val > 0.4 && dryScores[1].val > 0.3) skinType = "combination";

  const severityPenalty: Record<Severity, number> = {
    none: 0,
    mild: 3,
    moderate: 7,
    high: 12,
  };
  const totalPenalty = concerns.reduce(
    (sum, c) => sum + severityPenalty[c.severity],
    0
  );
  const overallScore = Math.max(52, Math.min(94, 92 - totalPenalty));

  const avgConfidence =
    concerns.reduce((sum, c) => sum + c.confidence, 0) / concerns.length;
  const uncertain = avgConfidence < 0.64;

  const highCount = concerns.filter((c) => c.severity === "high").length;
  const widespreadPatternFlag = highCount >= 2;

  return {
    skinType,
    concerns,
    overallScore,
    uncertain,
    widespreadPatternFlag,
    source: "client-canvas",
    timestamp: new Date().toISOString(),
  };
}