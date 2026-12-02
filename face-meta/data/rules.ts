import {
  ConcernFinding,
  RoutinePlan,
  RoutineStep,
  Sensitivity,
  SkinAnalysisResult,
  UserPreferences,
} from "@/types/skin";

const REGION_LABELS: Record<string, string> = {
  forehead: "forehead",
  left_cheek: "left cheek",
  right_cheek: "right cheek",
  nose: "nose",
  chin: "chin",
};

function formatRegions(regions: string[]): string {
  if (!regions.length) return "overall complexion";
  const mapped = regions.map((r) => REGION_LABELS[r] || r);
  if (
    mapped.includes("forehead") &&
    mapped.includes("nose") &&
    mapped.includes("chin")
  ) {
    return "T-zone";
  }
  if (mapped.length === 1) return mapped[0];
  if (mapped.length === 2) return `${mapped[0]} and ${mapped[1]}`;
  return `${mapped.slice(0, -1).join(", ")}, and ${mapped[mapped.length - 1]}`;
}

function getConcern(
  concerns: ConcernFinding[],
  id: ConcernFinding["id"]
): ConcernFinding | undefined {
  return concerns.find((c) => c.id === id && c.severity !== "none");
}

function hasSensitivity(
  prefs: UserPreferences,
  sensitivity: Sensitivity
): boolean {
  return prefs.sensitivities.includes(sensitivity);
}

export function generateRoutinePlan(
  analysis: SkinAnalysisResult,
  preferences: UserPreferences = { goals: [], sensitivities: [] }
): RoutinePlan {
  const { skinType, concerns } = analysis;
  const oiliness = getConcern(concerns, "oiliness");
  const dryness = getConcern(concerns, "dryness");
  const redness = getConcern(concerns, "redness");
  const acne = getConcern(concerns, "acne");
  const unevenTone = getConcern(concerns, "uneven_tone");

  const fragranceFree =
    hasSensitivity(preferences, "fragrance") || Boolean(redness);
  const avoidSalicylic = hasSensitivity(preferences, "salicylic_acid");
  const avoidNiacinamide = hasSensitivity(preferences, "niacinamide");
  const avoidRetinoids = hasSensitivity(preferences, "retinoids");

  const morning: RoutineStep[] = [];
  const evening: RoutineStep[] = [];
  const conflictWarnings: string[] = [];

  const isOilyOrBreakout =
    (oiliness && oiliness.severity !== "mild") ||
    (acne && acne.severity !== "mild") ||
    skinType === "oily";

  if (isOilyOrBreakout && !dryness) {
    const useSalicylic = !avoidSalicylic;
    morning.push({
      id: "am-cleanser",
      order: 1,
      slot: "cleanser",
      category: fragranceFree
        ? "Fragrance-Free Foaming Gel Cleanser"
        : "Clarifying Gel Cleanser",
      keyIngredients: useSalicylic
        ? ["Salicylic Acid (0.5–2%)", "Glycerin", "Panthenol"]
        : ["Coco-Glucoside", "Zinc PCA", "Glycerin"],
      reason: `Because we noticed ${
        oiliness?.severity || acne?.severity || "noticeable"
      } shine and congestion on your ${formatRegions(
        oiliness?.regions || acne?.regions || ["forehead", "nose"]
      )}, a water-based gel lifts excess sebum without stripping.`,
      howToUse:
        "Massage onto damp skin for 30 seconds with lukewarm water, then rinse thoroughly.",
      cautions: useSalicylic
        ? ["Keep away from the immediate eye area.", "Pause if tightness occurs."]
        : ["Salicylic acid omitted per your sensitivity settings."],
      scienceSummary: useSalicylic
        ? "Beta-hydroxy acid dissolves oil inside pores while glycerin preserves surface hydration."
        : "Mild non-ionic surfactants lift surface lipids while zinc helps balance shine.",
    });

    evening.push({
      id: "pm-cleanser",
      order: 1,
      slot: "cleanser",
      category: "Gentle Purifying Gel Cleanser",
      keyIngredients: ["Amino Acid Surfactants", "Glycerin", "Allantoin"],
      reason:
        "Removes daily sunscreen, pollution, and sebum buildup gently so evening treatments absorb evenly.",
      howToUse:
        "Cleanse for 45 seconds before patting skin partially damp with a clean towel.",
      cautions: ["Avoid hot water, which can trigger rebound oiliness."],
      scienceSummary:
        "Amino-acid cleansing agents lift oxidized sebum without disrupting skin pH.",
    });
  } else {
    morning.push({
      id: "am-cleanser",
      order: 1,
      slot: "cleanser",
      category: "Fragrance-Free Hydrating Cream Cleanser",
      keyIngredients: ["Ceramides", "Glycerin", "Oat Extract"],
      reason: `Because we noticed ${
        dryness ? `${dryness.severity} dryness` : "delicate barrier needs"
      } on your ${formatRegions(
        dryness?.regions || ["left_cheek", "right_cheek"]
      )}, a non-foaming cream cleanses without depleting natural lipids.`,
      howToUse:
        "Apply to dry or damp skin, massage gently for 30 seconds, and rinse with cool-to-lukewarm water.",
      cautions: ["On very dry mornings, rinsing with plain lukewarm water is also fine."],
      scienceSummary:
        "Emollient cleansing phases deposit skin-identical lipids while lifting overnight residue.",
    });

    evening.push({
      id: "pm-cleanser",
      order: 1,
      slot: "cleanser",
      category: "Soothing Milk or Cream Cleanser",
      keyIngredients: ["Squalane", "Ceramide NP", "Panthenol"],
      reason:
        "Dissolves mineral or chemical sunscreen gently while leaving your lipid barrier cushioned overnight.",
      howToUse:
        "Massage gently over dry skin first to break down SPF, then emulsify with water and rinse.",
      cautions: ["Pat dry gently rather than rubbing with a coarse towel."],
      scienceSummary:
        "Plant-derived squalane solubilizes lipid-soluble SPF filters without surfactant irritation.",
    });
  }

  if (redness && (redness.severity === "moderate" || redness.severity === "high")) {
    morning.push({
      id: "am-treat",
      order: 2,
      slot: "treat",
      category: "Fragrance-Free Calming Serum",
      keyIngredients: ["Centella Asiatica (Madecassoside)", "Azelaic Acid (10%)", "Allantoin"],
      reason: `Because we noticed ${redness.severity} visible redness on your ${formatRegions(
        redness.regions
      )}, centella and azelaic acid help visibly quiet surface flush.`,
      howToUse: "Press 2–3 drops onto clean, dry skin before moisturiser.",
      cautions: [
        "Azelaic acid can cause brief mild tingling during the first week; introduce every other morning if sensitive.",
        "Always follow with broad-spectrum SPF.",
      ],
      scienceSummary:
        "Triterpenes from Centella asiatica soothe visible reactivity while azelaic acid refines uneven tone.",
    });
  } else if (unevenTone || preferences.goals.includes("even_tone")) {
    morning.push({
      id: "am-treat",
      order: 2,
      slot: "treat",
      category: "Antioxidant Vitamin C Serum",
      keyIngredients: [
        "Vitamin C (L-Ascorbic Acid 10–15% or SAP)",
        "Ferulic Acid",
        "Vitamin E",
      ],
      reason: `Because we noticed ${
        unevenTone ? `${unevenTone.severity} uneven tone` : "tone-brightening goals"
      } across your ${formatRegions(
        unevenTone?.regions || ["left_cheek", "right_cheek"]
      )}, Vitamin C supports a more uniform look and boosts UV defence.`,
      howToUse: "Apply 3–4 drops to dry skin each morning before moisturiser and sunscreen.",
      cautions: [
        "Store tightly closed away from direct sunlight.",
        "If stinging occurs, switch to a gentler Vitamin C derivative.",
      ],
      scienceSummary:
        "Topical L-ascorbic acid neutralizes free radicals generated by UV exposure and supports even pigment distribution.",
    });
  } else if (!avoidNiacinamide) {
    morning.push({
      id: "am-treat",
      order: 2,
      slot: "treat",
      category: "Balancing Niacinamide & Hydration Serum",
      keyIngredients: ["Niacinamide (4–5%)", "Hyaluronic Acid", "Panthenol"],
      reason: `Because we noticed ${
        oiliness
          ? `${oiliness.severity} oiliness on your ${formatRegions(oiliness.regions)}`
          : "balanced daily support needs"
      }, moderate-strength niacinamide refines pore appearance and supports barrier resilience.`,
      howToUse: "Smooth 2–3 drops over slightly damp skin before moisturiser.",
      cautions: ["Concentrations above 5% are unnecessary and may cause flushing."],
      scienceSummary:
        "Vitamin B3 (niacinamide) encourages natural ceramide synthesis and moderates surface sebum flow.",
    });
  } else {
    morning.push({
      id: "am-treat",
      order: 2,
      slot: "treat",
      category: "Multi-Weight Hyaluronic & Panthenol Serum",
      keyIngredients: ["Hyaluronic Acid", "Panthenol (Vitamin B5)", "Beta-Glucan"],
      reason:
        "Niacinamide was excluded per your sensitivity profile; beta-glucan and hyaluronic acid draw water into the upper skin layers cleanly.",
      howToUse: "Apply onto damp skin immediately after cleansing, then seal with moisturiser.",
      cautions: ["Always layer a moisturiser over humectants in dry indoor air."],
      scienceSummary:
        "Humectant polysaccharides bind moisture within the stratum corneum for smooth elasticity.",
    });
  }

  const needsBlemishCare = Boolean(acne && acne.severity !== "none");
  const canUseRetinoid =
    !avoidRetinoids &&
    !redness &&
    (needsBlemishCare || Boolean(unevenTone));
  const canUseBHA = !avoidSalicylic && (needsBlemishCare || Boolean(oiliness));

  if (canUseRetinoid) {
    evening.push({
      id: "pm-treat",
      order: 2,
      slot: "treat",
      category: "Gentle Encapsulated Retinoid Serum",
      keyIngredients: ["Retinaldehyde or Retinol (0.1–0.3%)", "Ceramides", "Bisabolol"],
      reason: `Because we noticed ${
        acne
          ? `${acne.severity} breakouts`
          : `${unevenTone?.severity || "mild"} uneven tone`
      } on your ${formatRegions(
        acne?.regions || unevenTone?.regions || ["chin", "forehead"]
      )}, a low-strength evening retinoid encourages steady surface renewal.`,
      howToUse:
        "Apply a pea-sized amount to completely dry skin 2–3 nights per week, gradually increasing as tolerated.",
      cautions: [
        "Do not layer with strong exfoliating acids (AHA/BHA) on the same night.",
        "Avoid during pregnancy or nursing; consult a clinician.",
      ],
      scienceSummary:
        "Encapsulated retinoids release gradually overnight to support healthy cell turnover with minimal dryness.",
    });

    if (canUseBHA) {
      conflictWarnings.push(
        "Active Conflict Guard: Your morning cleanser or optional exfoliant contains salicylic acid while your evening routine includes a retinoid. Avoid layering salicylic acid and retinoids in the same evening session to prevent over-exfoliation."
      );
    }
  } else if (canUseBHA) {
    evening.push({
      id: "pm-treat",
      order: 2,
      slot: "treat",
      category: "Leave-On BHA Pore-Refining Liquid",
      keyIngredients: ["Salicylic Acid (1–2%)", "Green Tea Extract", "Betaine"],
      reason: `Because we noticed ${
        acne
          ? `${acne.severity} breakouts`
          : `${oiliness?.severity || "moderate"} oiliness`
      } on your ${formatRegions(
        acne?.regions || oiliness?.regions || ["nose", "chin"]
      )}, a gentle leave-on BHA keeps pores clear overnight.`,
      howToUse:
        "Sweep a few drops over targeted areas 2–3 evenings per week after cleansing.",
      cautions: [
        "Limit use to 2–3 nights weekly so your moisture barrier stays comfortable.",
      ],
      scienceSummary:
        "Oil-soluble salicylic acid penetrates congested follicles to loosen compacted dead skin cells.",
    });
  } else {
    evening.push({
      id: "pm-treat",
      order: 2,
      slot: "treat",
      category: "Barrier-Replenishing Peptide & Centella Serum",
      keyIngredients: ["Centella Asiatica", "Panthenol", "Multi-Peptide Complex"],
      reason: `Because we noticed ${
        redness
          ? `${redness.severity} redness`
          : dryness
          ? `${dryness.severity} dryness`
          : "barrier recovery needs"
      } on your ${formatRegions(
        redness?.regions || dryness?.regions || ["left_cheek", "right_cheek"]
      )}, this soothing serum supports overnight recovery without strong acids or retinoids.`,
      howToUse: "Press 3 drops into clean skin every evening before moisturiser.",
      cautions: ["Suitable for nightly use alongside gentle moisturisers."],
      scienceSummary:
        "Signal peptides and madecassoside calm transient surface stress while supporting natural barrier repair.",
    });
  }

  if (
    preferences.goals.includes("clear_pores") &&
    preferences.goals.includes("even_tone") &&
    !avoidRetinoids &&
    !avoidSalicylic
  ) {
    conflictWarnings.push(
      "Layering Note: Combining Vitamin C (AM), Salicylic Acid, and Retinoids (PM) introduces three active pathways. Introduce one new product per week."
    );
  }

  const needsOilFree =
    skinType === "oily" ||
    (oiliness && oiliness.severity !== "none" && !dryness);

  if (needsOilFree) {
    morning.push({
      id: "am-moisturise",
      order: 3,
      slot: "moisturise",
      category: "Oil-Free Gel-Cream Moisturiser",
      keyIngredients: ["Hyaluronic Acid", "Squalane (lightweight)", "Glycerin"],
      reason: `Because we noticed ${
        oiliness?.severity || "noticeable"
      } oiliness on your ${formatRegions(
        oiliness?.regions || ["forehead", "nose"]
      )}, a breathable gel-cream hydrates without heavy waxes or pore-clogging esters.`,
      howToUse: "Smooth a nickel-sized layer over serum before applying sunscreen.",
      cautions: ["Allow 60 seconds to absorb before layering SPF."],
      scienceSummary:
        "Water-rich polymer networks deliver hydration with a weightless, non-greasy finish.",
    });

    evening.push({
      id: "pm-moisturise",
      order: 3,
      slot: "moisturise",
      category: "Lightweight Barrier Gel-Lotion",
      keyIngredients: avoidNiacinamide
        ? ["Ceramides", "Allantoin"]
        : ["Ceramides", "Niacinamide (2%)", "Allantoin"],
      reason:
        "Replenishes overnight water loss while keeping congestion-prone zones balanced.",
      howToUse: "Apply evenly across face and neck as your final evening step.",
      cautions: ["Apply a slightly thinner layer over the nose and chin if prone to shine."],
      scienceSummary:
        "Low-viscosity ceramides reinforce intercellular lipids without occlusive heaviness.",
    });
  } else {
    morning.push({
      id: "am-moisturise",
      order: 3,
      slot: "moisturise",
      category: "Fragrance-Free Ceramide Cream",
      keyIngredients: ["Ceramides NP/AP/EOP", "Hyaluronic Acid", "Shea Butter"],
      reason: `Because we noticed ${
        dryness ? `${dryness.severity} dryness` : "moisture-retention needs"
      } on your ${formatRegions(
        dryness?.regions || ["left_cheek", "right_cheek"]
      )}, ceramides and hyaluronic acid lock in moisture under sunscreen.`,
      howToUse: "Warm a pea-to-almond-sized amount between fingers and press into skin.",
      cautions: ["Fragrance-free formulation selected to minimize reactivity."],
      scienceSummary:
        "A 3:1:1 ratio of ceramides, cholesterol, and fatty acids mimics natural stratum corneum lipids.",
    });

    evening.push({
      id: "pm-moisturise",
      order: 3,
      slot: "moisturise",
      category: "Rich Barrier Recovery Cream",
      keyIngredients: ["Ceramides", "Squalane", "Colloidal Oatmeal"],
      reason:
        "Seals in evening hydration and reduces overnight transepidermal water loss.",
      howToUse: "Apply generously as the final evening step, focusing on dry cheeks.",
      cautions: ["If you use a retinoid, apply moisturiser 10 minutes afterward to buffer dryness."],
      scienceSummary:
        "Semi-occlusive squalane and beta-glucan-rich colloidal oat calm dry, flaky patches overnight.",
    });
  }

  morning.push({
    id: "am-protect",
    order: 4,
    slot: "protect",
    category: fragranceFree
      ? "Fragrance-Free Mineral Broad-Spectrum Sunscreen SPF 30+"
      : "Broad-Spectrum Daily Sunscreen SPF 30+",
    keyIngredients: fragranceFree
      ? ["Zinc Oxide (Non-Nano)", "Titanium Dioxide", "Squalane"]
      : ["Broad-Spectrum UV Filters (SPF 30–50)", "Vitamin E", "Glycerin"],
    reason:
      "Daily broad-spectrum SPF 30+ is the single most effective step to prevent UV-driven redness, uneven tone, and barrier stress.",
    howToUse:
      "Apply two finger-lengths evenly over face, ears, and neck 15 minutes before sun exposure. Reapply every 2 hours outdoors.",
    cautions: [
      "Never skip SPF on cloudy days or when using Vitamin C, azelaic acid, or evening retinoids.",
    ],
    scienceSummary:
      "Broad-spectrum UVA/UVB filters prevent photo-oxidation of skin lipids and excess melanin signaling.",
  });

  if (dryness && dryness.severity === "high") {
    evening.push({
      id: "pm-extra",
      order: 4,
      slot: "extra",
      category: "Optional: Pure Squalane or Petrolatum Barrier Balm",
      keyIngredients: ["100% Sugarcane Squalane", "Bisabolol"],
      reason: `Because we noticed high dryness on your ${formatRegions(
        dryness.regions
      )}, pressing 2 drops of squalane over dry patches prevents overnight flaking.`,
      howToUse: "Pat gently onto dry areas only, after your evening cream.",
      cautions: ["Do not layer thick occlusives directly over strong retinoids or acids."],
      scienceSummary:
        "Biomimetic squalane reduces transepidermal water loss without comedogenic heavy oils.",
    });
  }

  const lifestyleTips = [
    {
      title: "Consistent Sleep Rhythm",
      detail:
        "Aim for 7–8 hours of regular sleep; skin barrier recovery and micro-circulation peak during deep rest.",
    },
    {
      title: "Steady Daily Hydration",
      detail:
        "Drink water consistently across the day and consider a bedside humidifier if indoor air conditioning dries your cheeks.",
    },
    {
      title: "Smart Sun Habits",
      detail:
        "Pair morning SPF 30+ with shade or a wide-brimmed hat during peak midday UV hours (10 AM – 4 PM).",
    },
  ];

  return {
    morning,
    evening,
    conflictWarnings,
    lifestyleTips,
  };
}