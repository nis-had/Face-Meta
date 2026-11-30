import { describe, expect, it } from "vitest";
import { generateRoutinePlan } from "./rules";
import { SkinAnalysisResult } from "@/types/skin";

const baseAnalysis: SkinAnalysisResult = {
  skinType: "combination",
  concerns: [
    {
      id: "oiliness",
      severity: "moderate",
      confidence: 0.84,
      regions: ["forehead", "nose", "chin"],
      note: "Moderate T-zone shine",
    },
  ],
  overallScore: 76,
  uncertain: false,
  widespreadPatternFlag: false,
  source: "client-canvas",
  timestamp: new Date().toISOString(),
};

describe("generateRoutinePlan", () => {
  it("always includes SPF 30+ in morning routine and never in evening routine", () => {
    const plan = generateRoutinePlan(baseAnalysis);
    const amProtect = plan.morning.find((s) => s.slot === "protect");
    const pmProtect = plan.evening.find((s) => s.slot === "protect");

    expect(amProtect).toBeDefined();
    expect(amProtect?.category).toContain("SPF 30+");
    expect(pmProtect).toBeUndefined();
  });

  it("recommends salicylic acid gel cleanser and oil-free moisturiser for oily skin", () => {
    const plan = generateRoutinePlan({
      ...baseAnalysis,
      skinType: "oily",
    });
    expect(plan.morning[0].keyIngredients.join(" ")).toContain("Salicylic Acid");
    expect(
      plan.morning.find((s) => s.slot === "moisturise")?.category
    ).toContain("Oil-Free");
  });

  it("filters out salicylic acid and niacinamide when declared as sensitivities", () => {
    const plan = generateRoutinePlan(
      { ...baseAnalysis, skinType: "oily" },
      { goals: [], sensitivities: ["salicylic_acid", "niacinamide"] }
    );
    const allIngredients = [...plan.morning, ...plan.evening]
      .flatMap((s) => s.keyIngredients)
      .join(" ");

    expect(allIngredients).not.toContain("Salicylic Acid");
    expect(allIngredients).not.toContain("Niacinamide");
  });
});