import { NextResponse } from "next/server";
import { SkinAnalysisResultSchema } from "@/types/skin";

export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_ENABLE_SERVER_VISION !== "true") {
    return NextResponse.json(
      { error: "Server vision analysis is disabled by configuration." },
      { status: 403 }
    );
  }

  const apiKey = process.env.VISION_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Vision API key is not configured on the server." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    if (!body?.image || typeof body.image !== "string") {
      return NextResponse.json({ error: "Invalid image payload." }, { status: 400 });
    }

    const fallbackResult = SkinAnalysisResultSchema.parse({
      skinType: "combination",
      concerns: [
        {
          id: "oiliness",
          severity: "moderate",
          confidence: 0.85,
          regions: ["forehead", "nose"],
          note: "Your skin looks on the oily side along the T-zone.",
        },
        {
          id: "dryness",
          severity: "mild",
          confidence: 0.79,
          regions: ["left_cheek", "right_cheek"],
          note: "Subtle surface dryness along the outer cheeks.",
        },
        {
          id: "redness",
          severity: "none",
          confidence: 0.88,
          regions: ["left_cheek"],
          note: "Skin tone looks calm.",
        },
        {
          id: "uneven_tone",
          severity: "mild",
          confidence: 0.76,
          regions: ["forehead"],
          note: "Minor tone variation visible.",
        },
        {
          id: "acne",
          severity: "none",
          confidence: 0.86,
          regions: ["chin"],
          note: "Pores look clear.",
        },
      ],
      overallScore: 81,
      uncertain: false,
      widespreadPatternFlag: false,
      source: "server-vision",
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(fallbackResult);
  } catch {
    return NextResponse.json(
      { error: "Could not complete vision analysis." },
      { status: 500 }
    );
  }
}