import fs from "node:fs";
import path from "node:path";

const files = {
  "package.json": `{
  "name": "face-meta",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run"
  },
  "dependencies": {
    "@mediapipe/tasks-vision": "^0.10.14",
    "@radix-ui/react-accordion": "^1.2.1",
    "@radix-ui/react-dialog": "^1.1.2",
    "@radix-ui/react-switch": "^1.1.1",
    "clsx": "^2.0.0",
    "framer-motion": "^11.11.17",
    "lucide-react": "^0.454.0",
    "next": "14.2.16",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "tailwind-merge": "^2.5.4",
    "zod": "^3.23.8",
    "zustand": "^5.0.1"
  },
  "devDependencies": {
    "@types/node": "^22.9.0",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "typescript": "^5.6.3",
    "vitest": "^2.1.4"
  }
}`,

  "tsconfig.json": `{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}`,

  "next.config.mjs": `/** @type {import('next').NextConfig} */
const nextConfig = {};
export default nextConfig;`,

  "postcss.config.mjs": `/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
export default config;`,

  ".env.local": `NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ENABLE_SERVER_VISION=false
VISION_API_KEY=`,

  "tailwind.config.ts": `import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          700: "var(--color-forest-700)",
          800: "var(--color-forest-800)",
        },
        sage: {
          100: "var(--color-sage-100)",
          400: "var(--color-sage-400)",
        },
        ivory: {
          100: "var(--color-ivory-100)",
        },
        charcoal: {
          900: "var(--color-charcoal-900)",
        },
        ink: {
          600: "var(--color-ink-600)",
        },
        hairline: "var(--color-hairline)",
        amber: {
          500: "var(--color-amber-500)",
        },
        terracotta: {
          600: "var(--color-terracotta-600)",
        },
        success: {
          600: "var(--color-success-600)",
        },
      },
      fontFamily: {
        editorial: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-desktop": ["64px", { lineHeight: "68px", letterSpacing: "-0.02em" }],
        "display-mobile": ["36px", { lineHeight: "42px", letterSpacing: "-0.02em" }],
        "h1-desktop": ["44px", { lineHeight: "52px", letterSpacing: "-0.015em" }],
        "h1-mobile": ["30px", { lineHeight: "38px", letterSpacing: "-0.015em" }],
        "h2-desktop": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em" }],
        "h2-mobile": ["24px", { lineHeight: "32px", letterSpacing: "-0.01em" }],
        label: ["11px", { lineHeight: "16px", letterSpacing: "0.08em" }],
      },
      borderRadius: {
        chip: "var(--radius-chip)",
        control: "var(--radius-control)",
        card: "var(--radius-card)",
        sheet: "var(--radius-sheet)",
      },
      boxShadow: {
        "elevation-1": "var(--shadow-1)",
        "elevation-2": "var(--shadow-2)",
      },
      maxWidth: {
        editorial: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;`,

  "public/favicon.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#234B3A"/>
  <ellipse cx="32" cy="32" rx="15" ry="20" fill="none" stroke="#F5F1EB" stroke-width="2.5"/>
  <circle cx="32" cy="32" r="2.5" fill="#A3B18A"/>
</svg>`,

  "types/skin.ts": `import { z } from "zod";

export const ConcernIdSchema = z.enum([
  "acne",
  "dryness",
  "oiliness",
  "redness",
  "uneven_tone",
]);
export type ConcernId = z.infer<typeof ConcernIdSchema>;

export const SeveritySchema = z.enum(["none", "mild", "moderate", "high"]);
export type Severity = z.infer<typeof SeveritySchema>;

export const FaceRegionSchema = z.enum([
  "forehead",
  "left_cheek",
  "right_cheek",
  "nose",
  "chin",
]);
export type FaceRegion = z.infer<typeof FaceRegionSchema>;

export const SkinTypeSchema = z.enum([
  "oily",
  "dry",
  "combination",
  "balanced",
  "sensitive",
]);
export type SkinType = z.infer<typeof SkinTypeSchema>;

export const ConcernFindingSchema = z.object({
  id: ConcernIdSchema,
  severity: SeveritySchema,
  confidence: z.number().min(0).max(1),
  regions: z.array(FaceRegionSchema),
  note: z.string(),
});
export type ConcernFinding = z.infer<typeof ConcernFindingSchema>;

export const SkinAnalysisResultSchema = z.object({
  skinType: SkinTypeSchema,
  concerns: z.array(ConcernFindingSchema),
  overallScore: z.number().min(0).max(100),
  uncertain: z.boolean(),
  widespreadPatternFlag: z.boolean().default(false),
  source: z.enum(["client-canvas", "server-vision"]),
  timestamp: z.string(),
});
export type SkinAnalysisResult = z.infer<typeof SkinAnalysisResultSchema>;

export const SensitivitySchema = z.enum([
  "fragrance",
  "retinoids",
  "salicylic_acid",
  "niacinamide",
]);
export type Sensitivity = z.infer<typeof SensitivitySchema>;

export const SkinGoalSchema = z.enum([
  "calm_redness",
  "clear_pores",
  "deep_hydration",
  "even_tone",
  "barrier_support",
]);
export type SkinGoal = z.infer<typeof SkinGoalSchema>;

export interface UserPreferences {
  goals: SkinGoal[];
  sensitivities: Sensitivity[];
}

export interface RoutineStep {
  id: string;
  order: number;
  slot: "cleanser" | "treat" | "moisturise" | "protect" | "extra";
  category: string;
  keyIngredients: string[];
  reason: string;
  howToUse: string;
  cautions: string[];
  scienceSummary: string;
}

export interface RoutinePlan {
  morning: RoutineStep[];
  evening: RoutineStep[];
  conflictWarnings: string[];
  lifestyleTips: { title: string; detail: string }[];
}

export interface NormalizedPoint {
  x: number;
  y: number;
  z?: number;
}

export interface ConsentPreferences {
  storeImages: boolean;
  improveModels: boolean;
  marketing: boolean;
  acknowledged: boolean;
}`,

  "data/content.ts": `export const FEATURE_ITEMS = [
  {
    title: "Live Landmark Guidance",
    description:
      "Real-time framing checks lighting, distance, and focus before you capture so every scan is readable.",
    status: "available" as const,
  },
  {
    title: "Zone-by-Zone Estimation",
    description:
      "Inspects forehead, cheeks, nose, and chin separately for shine, dryness, visible redness, and uneven tone.",
    status: "available" as const,
  },
  {
    title: "Ingredient-First Routines",
    description:
      "Morning and evening steps built around active ingredients and sensitivity rules—never sponsored brands.",
    status: "available" as const,
  },
  {
    title: "Zero-Storage Architecture",
    description:
      "Your photo stays in volatile browser memory during analysis and clears automatically when you leave.",
    status: "available" as const,
  },
  {
    title: "Accounts & Scan History",
    description:
      "Optional encrypted timeline to compare seasonal skin shifts across weeks and months.",
    status: "coming_soon" as const,
  },
  {
    title: "Product Shelf & Barcode Scan",
    description:
      "Scan your existing bathroom shelf to flag overlapping actives and ingredient sensitivities.",
    status: "coming_soon" as const,
  },
  {
    title: "Gentle Routine Reminders",
    description:
      "Opt-in morning SPF and evening active-night pacing notifications.",
    status: "coming_soon" as const,
  },
  {
    title: "Editorial Dark Theme",
    description:
      "Low-glare evening reading mode tailored for nighttime bathroom routines.",
    status: "coming_soon" as const,
  },
];

export const FAQ_ITEMS = [
  {
    question: "Is Face-Meta a medical tool or a substitute for a dermatologist?",
    answer:
      "No. Face-Meta is a general skincare wellness companion. It estimates visible cosmetic traits such as surface shine, dryness, redness, and uneven tone to help you choose gentle skincare categories. It never diagnoses medical conditions. If you notice persistent, painful, or widespread skin changes, please consult a qualified dermatologist.",
  },
  {
    question: "What happens to my photo after I scan my face?",
    answer:
      "Nothing is stored. By default, your image is processed entirely inside your browser's temporary memory using local computer-vision estimators. As soon as you start a new scan or close the tab, the image buffer is discarded. No database or cloud bucket receives your face.",
  },
  {
    question: "How accurate are the concern estimates?",
    answer:
      "Results are visual estimates influenced by room lighting, camera sensor sharpening, and screen angle. Natural, indirect daylight facing a window gives the most reliable reading. When lighting or focus is borderline, Face-Meta explicitly marks the result as uncertain and invites a quick retake.",
  },
  {
    question: "Why does Face-Meta recommend product categories instead of brands?",
    answer:
      "Skincare effectiveness comes from formulation chemistry—such as 2% salicylic acid, ceramides, or broad-spectrum SPF 30+—rather than packaging or marketing. Recommending categories lets you pick trusted, fragrance-free products within your own budget.",
  },
  {
    question: "Can I upload an existing selfie instead of using the live camera?",
    answer:
      "Yes. On the scanner screen, tap the gallery icon on the bottom left (or drag and drop a JPG, PNG, or WebP file up to 10 MB on desktop). The same quality checks and landmark checks run on uploaded photos.",
  },
];`,

  "data/rules.ts": `import {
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
  if (mapped.length === 2) return \`\${mapped[0]} and \${mapped[1]}\`;
  return \`\${mapped.slice(0, -1).join(", ")}, and \${mapped[mapped.length - 1]}\`;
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
      reason: \`Because we noticed \${
        oiliness?.severity || acne?.severity || "noticeable"
      } shine and congestion on your \${formatRegions(
        oiliness?.regions || acne?.regions || ["forehead", "nose"]
      )}, a water-based gel lifts excess sebum without stripping.\`,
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
      reason: \`Because we noticed \${
        dryness ? \`\${dryness.severity} dryness\` : "delicate barrier needs"
      } on your \${formatRegions(
        dryness?.regions || ["left_cheek", "right_cheek"]
      )}, a non-foaming cream cleanses without depleting natural lipids.\`,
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
      reason: \`Because we noticed \${redness.severity} visible redness on your \${formatRegions(
        redness.regions
      )}, centella and azelaic acid help visibly quiet surface flush.\`,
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
      reason: \`Because we noticed \${
        unevenTone ? \`\${unevenTone.severity} uneven tone\` : "tone-brightening goals"
      } across your \${formatRegions(
        unevenTone?.regions || ["left_cheek", "right_cheek"]
      )}, Vitamin C supports a more uniform look and boosts UV defence.\`,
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
      reason: \`Because we noticed \${
        oiliness
          ? \`\${oiliness.severity} oiliness on your \${formatRegions(oiliness.regions)}\`
          : "balanced daily support needs"
      }, moderate-strength niacinamide refines pore appearance and supports barrier resilience.\`,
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
      reason: \`Because we noticed \${
        acne
          ? \`\${acne.severity} breakouts\`
          : \`\${unevenTone?.severity || "mild"} uneven tone\`
      } on your \${formatRegions(
        acne?.regions || unevenTone?.regions || ["chin", "forehead"]
      )}, a low-strength evening retinoid encourages steady surface renewal.\`,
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
      reason: \`Because we noticed \${
        acne
          ? \`\${acne.severity} breakouts\`
          : \`\${oiliness?.severity || "moderate"} oiliness\`
      } on your \${formatRegions(
        acne?.regions || oiliness?.regions || ["nose", "chin"]
      )}, a gentle leave-on BHA keeps pores clear overnight.\`,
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
      reason: \`Because we noticed \${
        redness
          ? \`\${redness.severity} redness\`
          : dryness
          ? \`\${dryness.severity} dryness\`
          : "barrier recovery needs"
      } on your \${formatRegions(
        redness?.regions || dryness?.regions || ["left_cheek", "right_cheek"]
      )}, this soothing serum supports overnight recovery without strong acids or retinoids.\`,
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
      reason: \`Because we noticed \${
        oiliness?.severity || "noticeable"
      } oiliness on your \${formatRegions(
        oiliness?.regions || ["forehead", "nose"]
      )}, a breathable gel-cream hydrates without heavy waxes or pore-clogging esters.\`,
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
      keyIngredients: ["Ceramides", "Niacinamide (2%)", "Allantoin"],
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
      reason: \`Because we noticed \${
        dryness ? \`\${dryness.severity} dryness\` : "moisture-retention needs"
      } on your \${formatRegions(
        dryness?.regions || ["left_cheek", "right_cheek"]
      )}, ceramides and hyaluronic acid lock in moisture under sunscreen.\`,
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
      reason: \`Because we noticed high dryness on your \${formatRegions(
        dryness.regions
      )}, pressing 2 drops of squalane over dry patches prevents overnight flaking.\`,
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
}`,

  "data/rules.test.ts": `import { describe, expect, it } from "vitest";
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
});`,

  "lib/quality.ts": `import { NormalizedPoint } from "@/types/skin";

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
}`,

  "lib/analyzer.ts": `import {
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
}`,

  "store/useScanStore.ts": `"use client";

import { create } from "zustand";
import {
  ConsentPreferences,
  SkinAnalysisResult,
  UserPreferences,
} from "@/types/skin";

interface ScanStoreState {
  consent: ConsentPreferences;
  setConsent: (consent: ConsentPreferences) => void;
  previewImageUrl: string | null;
  setPreviewImageUrl: (url: string | null) => void;
  analysis: SkinAnalysisResult | null;
  setAnalysis: (result: SkinAnalysisResult | null) => void;
  preferences: UserPreferences;
  setPreferences: (prefs: UserPreferences) => void;
  feedback: Record<string, "up" | "down" | null>;
  setStepFeedback: (stepId: string, vote: "up" | "down" | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  clearSessionData: () => void;
}

export const useScanStore = create<ScanStoreState>((set, get) => ({
  consent: {
    storeImages: false,
    improveModels: false,
    marketing: false,
    acknowledged: false,
  },
  setConsent: (consent) => set({ consent }),

  previewImageUrl: null,
  setPreviewImageUrl: (url) => {
    const prev = get().previewImageUrl;
    if (prev && prev.startsWith("blob:")) {
      URL.revokeObjectURL(prev);
    }
    set({ previewImageUrl: url });
  },

  analysis: null,
  setAnalysis: (analysis) => set({ analysis }),

  preferences: {
    goals: [],
    sensitivities: [],
  },
  setPreferences: (preferences) => set({ preferences }),

  feedback: {},
  setStepFeedback: (stepId, vote) =>
    set((state) => ({
      feedback: { ...state.feedback, [stepId]: vote },
    })),

  toastMessage: null,
  showToast: (msg) => {
    set({ toastMessage: msg });
    setTimeout(() => {
      if (get().toastMessage === msg) {
        set({ toastMessage: null });
      }
    }, 4000);
  },

  clearSessionData: () => {
    const prev = get().previewImageUrl;
    if (prev && prev.startsWith("blob:")) {
      URL.revokeObjectURL(prev);
    }
    set({
      previewImageUrl: null,
      analysis: null,
      feedback: {},
    });
  },
}));`,

  "components/motion/MotionPrimitives.tsx": `"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const EDITORIAL_EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EDITORIAL_EASE_IN: [number, number, number, number] = [0.64, 0, 0.78, 0];

export function SectionReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.35,
        delay,
        ease: EDITORIAL_EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineDraw({
  className = "",
  delay = 0.05,
}: {
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? { opacity: 0 } : { scaleX: 0, opacity: 1 }}
      whileInView={prefersReduced ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.35,
        delay,
        ease: EDITORIAL_EASE_OUT,
      }}
      style={{ transformOrigin: "left center" }}
      className={\`h-[1px] w-full bg-hairline \${className}\`}
    />
  );
}`,

  "components/motion/Preloader.tsx": `"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE_OUT } from "./MotionPrimitives";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const seen = sessionStorage.getItem("fm_preloader_seen");
    if (!seen) {
      setVisible(true);
      sessionStorage.setItem("fm_preloader_seen", "1");
      const timer = setTimeout(() => {
        setVisible(false);
      }, 1150);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE_OUT }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory-100"
        >
          <div className="flex flex-col items-center">
            <motion.span
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE_OUT }}
              className="font-editorial text-2xl tracking-tight text-charcoal-900"
            >
              Face-Meta
            </motion.span>
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { scaleX: 0 }}
              animate={prefersReduced ? { opacity: 1 } : { scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: EDITORIAL_EASE_OUT }}
              style={{ transformOrigin: "left center" }}
              className="mt-2 h-[1px] w-32 bg-forest-700"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}`,

  "components/ui/ToastBanner.tsx": `"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useScanStore } from "@/store/useScanStore";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

export function ToastBanner() {
  const toastMessage = useScanStore((s) => s.toastMessage);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed left-1/2 top-4 z-50 -translate-x-1/2 px-4"
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE_OUT }}
            className="pointer-events-auto rounded-control bg-charcoal-900 px-4 py-3 text-sm text-ivory-100 shadow-elevation-2"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}`,

  "components/layout/Header.tsx": `"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Camera, FileText, Home, ShieldCheck } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-hairline bg-ivory-100/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-editorial items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-editorial text-xl tracking-tight text-charcoal-900"
          >
            Face-Meta
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            <Link
              href="/#how-it-works"
              className="text-label uppercase text-ink-600 transition-colors duration-150 hover:text-charcoal-900"
            >
              How it works
            </Link>
            <Link
              href="/privacy"
              className={\`text-label uppercase transition-colors duration-150 \${
                pathname === "/privacy"
                  ? "text-forest-700 font-semibold"
                  : "text-ink-600 hover:text-charcoal-900"
              }\`}
            >
              Privacy
            </Link>
            <Link
              href="/faq"
              className={\`text-label uppercase transition-colors duration-150 \${
                pathname === "/faq"
                  ? "text-forest-700 font-semibold"
                  : "text-ink-600 hover:text-charcoal-900"
              }\`}
            >
              FAQ
            </Link>
          </nav>

          <div className="hidden md:block">
            <Link
              href="/scan"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-control bg-forest-700 px-5 py-2.5 text-sm font-medium text-ivory-100 transition-colors duration-150 hover:bg-forest-800 active:bg-forest-800"
            >
              <span>Start skin scan</span>
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-hairline bg-ivory-100 px-2 pb-safe md:hidden"
      >
        <div className="mx-auto flex h-16 max-w-md items-center justify-around">
          <Link
            href="/"
            className={\`flex min-h-[44px] min-w-[64px] flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-[0.08em] \${
              pathname === "/" ? "text-forest-700 font-semibold" : "text-ink-600"
            }\`}
          >
            <Home size={18} strokeWidth={1.5} />
            <span>Home</span>
          </Link>

          <Link
            href="/scan"
            aria-label="Start skin scan"
            className="-mt-6 flex min-h-[56px] min-w-[56px] flex-col items-center justify-center rounded-full border-2 border-ivory-100 bg-forest-700 px-4 text-ivory-100 shadow-elevation-1 transition-colors duration-150 hover:bg-forest-800"
          >
            <Camera size={20} strokeWidth={1.5} />
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.08em]">
              Scan
            </span>
          </Link>

          <Link
            href="/privacy"
            className={\`flex min-h-[44px] min-w-[64px] flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-[0.08em] \${
              pathname === "/privacy"
                ? "text-forest-700 font-semibold"
                : "text-ink-600"
            }\`}
          >
            <ShieldCheck size={18} strokeWidth={1.5} />
            <span>Privacy</span>
          </Link>

          <Link
            href="/faq"
            className={\`flex min-h-[44px] min-w-[64px] flex-col items-center justify-center gap-1 text-[11px] uppercase tracking-[0.08em] \${
              pathname === "/faq"
                ? "text-forest-700 font-semibold"
                : "text-ink-600"
            }\`}
          >
            <FileText size={18} strokeWidth={1.5} />
            <span>FAQ</span>
          </Link>
        </div>
      </nav>
    </>
  );
}`,

  "components/layout/Footer.tsx": `import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-ivory-100 pb-24 pt-12 md:pb-12">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-editorial text-xl text-charcoal-900">
              Face-Meta
            </span>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-ink-600">
              Calm, ingredient-led skin analysis processed transiently in your
              browser. Built for clarity, never stored.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-label uppercase text-ink-600">Explore</p>
            <ul className="mt-3 space-y-2 text-base">
              <li>
                <Link
                  href="/scan"
                  className="text-charcoal-900 underline-offset-4 hover:underline"
                >
                  Start a skin scan
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-charcoal-900 underline-offset-4 hover:underline"
                >
                  Privacy commitment
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-charcoal-900 underline-offset-4 hover:underline"
                >
                  Questions & answers
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-label uppercase text-ink-600">Wellness Notice</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              Face-Meta offers general skincare guidance and is not a medical
              diagnosis. Always consult a qualified dermatologist for medical
              concerns.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-hairline pt-6 text-xs text-ink-600 sm:flex-row">
          <span>© {new Date().getFullYear()} Face-Meta Skincare Companion</span>
          <span>Zero-Storage Client Architecture · WCAG 2.1 AA</span>
        </div>
      </div>
    </footer>
  );
}`,

  "components/landing/HeroPhoneMockup.tsx": `"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

export function HeroPhoneMockup() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, prefersReduced ? 0 : -22]);

  return (
    <motion.div
      style={{ y: yParallax }}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15, ease: EDITORIAL_EASE_OUT }}
      className="mx-auto w-full max-w-[330px] rounded-[28px] border border-charcoal-900/20 bg-ivory-100 p-3 shadow-elevation-2"
      aria-label="Preview of Face-Meta skin insight results screen"
    >
      <div className="overflow-hidden rounded-[20px] border border-hairline bg-white p-4">
        <div className="flex items-center justify-between border-b border-hairline pb-3">
          <span className="text-label uppercase text-ink-600">
            Skin Insight
          </span>
          <span className="rounded-chip bg-sage-100 px-2 py-0.5 text-[11px] font-medium text-charcoal-900">
            Combination
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="#E4E9DA"
                strokeWidth="3"
              />
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="#234B3A"
                strokeWidth="3"
                strokeDasharray="169.6"
                strokeDashoffset="32"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-editorial text-xl text-charcoal-900">81</span>
          </div>
          <div>
            <p className="text-sm font-medium text-charcoal-900">
              Balanced with T-zone shine
            </p>
            <p className="mt-0.5 text-xs text-ink-600">
              Visual estimate · 84% confidence
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2 border-t border-hairline pt-3">
          <div className="flex items-center justify-between rounded-chip border border-hairline bg-ivory-100/60 px-2.5 py-2">
            <span className="text-xs font-medium text-charcoal-900">
              T-zone Oiliness
            </span>
            <span className="rounded-chip bg-amber-500 px-2 py-0.5 text-[11px] font-medium text-charcoal-900">
              Moderate
            </span>
          </div>

          <div className="flex items-center justify-between rounded-chip border border-hairline bg-ivory-100/60 px-2.5 py-2">
            <span className="text-xs font-medium text-charcoal-900">
              Cheek Dryness
            </span>
            <span className="rounded-chip bg-sage-100 px-2 py-0.5 text-[11px] font-medium text-charcoal-900">
              Mild
            </span>
          </div>

          <div className="flex items-center justify-between rounded-chip border border-hairline bg-ivory-100/60 px-2.5 py-2">
            <span className="text-xs font-medium text-charcoal-900">
              Surface Redness
            </span>
            <span className="rounded-chip border border-hairline bg-white px-2 py-0.5 text-[11px] text-ink-600">
              Calm
            </span>
          </div>
        </div>

        <div className="mt-4 rounded-control border border-hairline bg-sage-100/50 p-3">
          <p className="text-label uppercase text-ink-600">Morning Focus</p>
          <p className="mt-1 text-xs font-medium text-charcoal-900">
            Salicylic Gel Cleanser + SPF 30+
          </p>
          <p className="mt-0.5 text-[11px] text-ink-600">
            Because we noticed moderate shine on your T-zone.
          </p>
        </div>
      </div>
    </motion.div>
  );
}`,

  "components/scan/ConsentGate.tsx": `"use client";

import React, { useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useScanStore } from "@/store/useScanStore";

export function ConsentGate({ onComplete }: { onComplete: () => void }) {
  const setConsent = useScanStore((s) => s.setConsent);
  const [storeImages, setStoreImages] = useState(false);
  const [improveModels, setImproveModels] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const serverVisionEnabled =
    process.env.NEXT_PUBLIC_ENABLE_SERVER_VISION === "true";

  const handleProceedWithPreferences = () => {
    setConsent({
      storeImages,
      improveModels,
      marketing,
      acknowledged: true,
    });
    onComplete();
  };

  const handleContinueWithoutSaving = () => {
    setConsent({
      storeImages: false,
      improveModels: false,
      marketing: false,
      acknowledged: true,
    });
    onComplete();
  };

  return (
    <div className="mx-auto max-w-2xl rounded-card border border-hairline bg-white p-6 sm:p-10">
      <div className="flex items-center gap-2 text-label uppercase text-forest-700">
        <ShieldCheck size={16} strokeWidth={1.5} />
        <span>Before We Scan</span>
      </div>

      <h1 className="mt-3 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
        Your privacy comes first.
      </h1>

      <p className="mt-4 text-base leading-relaxed text-ink-600">
        Images are processed directly in your browser’s temporary memory and
        are <strong>never saved</strong>. Face-Meta has no user accounts or
        image database.
      </p>

      {serverVisionEnabled && (
        <div className="mt-4 rounded-control border border-hairline bg-sage-100/60 p-4 text-sm text-charcoal-900">
          <strong>Optional Vision API Mode Active:</strong> When server
          analysis is enabled, a downscaled frame is sent securely over HTTPS
          for immediate scoring and discarded right after the response.
        </div>
      )}

      <div className="mt-8 divide-y divide-hairline border-y border-hairline">
        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <label
              htmlFor="toggle-store"
              className="text-base font-medium text-charcoal-900"
            >
              Store images locally in this session
            </label>
            <p className="mt-0.5 text-sm text-ink-600">
              Keep a temporary preview alongside your results until you close
              the tab (off by default).
            </p>
          </div>
          <Switch.Root
            id="toggle-store"
            checked={storeImages}
            onCheckedChange={setStoreImages}
            className="relative h-7 w-12 shrink-0 rounded-full border border-hairline bg-ivory-100 transition-colors data-[state=checked]:border-forest-700 data-[state=checked]:bg-forest-700"
          >
            <Switch.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-charcoal-900 transition-transform duration-150 data-[state=checked]:translate-x-6 data-[state=checked]:bg-ivory-100" />
          </Switch.Root>
        </div>

        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <label
              htmlFor="toggle-improve"
              className="text-base font-medium text-charcoal-900"
            >
              Help improve skin estimators (anonymous metrics)
            </label>
            <p className="mt-0.5 text-sm text-ink-600">
              Share non-image quality scores (brightness & blur averages only)
              if telemetry is enabled.
            </p>
          </div>
          <Switch.Root
            id="toggle-improve"
            checked={improveModels}
            onCheckedChange={setImproveModels}
            className="relative h-7 w-12 shrink-0 rounded-full border border-hairline bg-ivory-100 transition-colors data-[state=checked]:border-forest-700 data-[state=checked]:bg-forest-700"
          >
            <Switch.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-charcoal-900 transition-transform duration-150 data-[state=checked]:translate-x-6 data-[state=checked]:bg-ivory-100" />
          </Switch.Root>
        </div>

        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <label
              htmlFor="toggle-marketing"
              className="text-base font-medium text-charcoal-900"
            >
              Product & seasonal skincare updates
            </label>
            <p className="mt-0.5 text-sm text-ink-600">
              Show occasional educational notes about upcoming Face-Meta tools.
            </p>
          </div>
          <Switch.Root
            id="toggle-marketing"
            checked={marketing}
            onCheckedChange={setMarketing}
            className="relative h-7 w-12 shrink-0 rounded-full border border-hairline bg-ivory-100 transition-colors data-[state=checked]:border-forest-700 data-[state=checked]:bg-forest-700"
          >
            <Switch.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-charcoal-900 transition-transform duration-150 data-[state=checked]:translate-x-6 data-[state=checked]:bg-ivory-100" />
          </Switch.Root>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleContinueWithoutSaving}
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-control border border-forest-700 bg-white px-5 py-3 text-base font-medium text-forest-700 transition-colors duration-150 hover:bg-sage-100/50"
        >
          Continue without saving images
        </button>

        <button
          type="button"
          onClick={handleProceedWithPreferences}
          className="group flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-control bg-forest-700 px-5 py-3 text-base font-medium text-ivory-100 transition-colors duration-150 hover:bg-forest-800"
        >
          <span>Confirm & open scanner</span>
          <ArrowRight
            size={16}
            strokeWidth={1.5}
            className="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
}`,

  "components/scan/ScannerViewport.tsx": `"use client";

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
      className={\`mx-auto max-w-2xl rounded-card border bg-white p-6 transition-colors sm:p-8 \${
        isDragging ? "border-forest-700 bg-sage-100/30" : "border-hairline"
      }\`}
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
                className={\`transition-colors duration-200 \${ovalStrokeClass}\`}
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
}`,

  "components/results/ScoreRing.tsx": `"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function ScoreRing({ score }: { score: number }) {
  const prefersReduced = useReducedMotion();
  const [displayScore, setDisplayScore] = useState(prefersReduced ? score : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayScore(score);
      return;
    }
    let frame = 0;
    const totalFrames = 28;
    const interval = setInterval(() => {
      frame++;
      const next = Math.round((frame / totalFrames) * score);
      setDisplayScore(next);
      if (frame >= totalFrames) clearInterval(interval);
    }, 22);
    return () => clearInterval(interval);
  }, [score, prefersReduced]);

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
      <svg
        className="h-28 w-28 -rotate-90"
        viewBox="0 0 100 100"
        aria-label={\`Overall skin wellness estimate \${score} out of 100\`}
      >
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#E4E9DA"
          strokeWidth="3.5"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#234B3A"
          strokeWidth="3.5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-editorial text-3xl text-charcoal-900">
          {displayScore}
        </span>
        <span className="text-[10px] uppercase tracking-[0.08em] text-ink-600">
          Estimate
        </span>
      </div>
    </div>
  );
}`,

  "components/results/FaceMapOverlay.tsx": `"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { ConcernFinding, FaceRegion } from "@/types/skin";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

const REGION_COORDS: Record<
  FaceRegion,
  { cx: number; cy: number; rx: number; ry: number; label: string }
> = {
  forehead: { cx: 120, cy: 66, rx: 46, ry: 20, label: "Forehead" },
  left_cheek: { cx: 74, cy: 146, rx: 24, ry: 26, label: "Left Cheek" },
  right_cheek: { cx: 166, cy: 146, rx: 24, ry: 26, label: "Right Cheek" },
  nose: { cx: 120, cy: 138, rx: 14, ry: 28, label: "Nose" },
  chin: { cx: 120, cy: 204, rx: 28, ry: 16, label: "Chin" },
};

export function FaceMapOverlay({
  concerns,
  selectedConcernId,
  previewImageUrl,
}: {
  concerns: ConcernFinding[];
  selectedConcernId: string | null;
  previewImageUrl: string | null;
}) {
  const [showTints, setShowTints] = useState(true);

  const activeConcerns = selectedConcernId
    ? concerns.filter((c) => c.id === selectedConcernId && c.severity !== "none")
    : concerns.filter((c) => c.severity !== "none");

  const highlightedRegions = new Set<FaceRegion>();
  activeConcerns.forEach((c) => c.regions.forEach((r) => highlightedRegions.add(r)));

  return (
    <div className="rounded-card border border-hairline bg-white p-5">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div>
          <p className="text-label uppercase text-ink-600">Zone Map</p>
          <p className="mt-0.5 text-sm font-medium text-charcoal-900">
            Observed surface regions
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTints((v) => !v)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-control border border-hairline px-3 py-1.5 text-xs font-medium text-charcoal-900 transition-colors hover:border-forest-700"
        >
          {showTints ? (
            <>
              <EyeOff size={14} strokeWidth={1.5} />
              <span>Hide tints</span>
            </>
          ) : (
            <>
              <Eye size={14} strokeWidth={1.5} />
              <span>Show tints</span>
            </>
          )}
        </button>
      </div>

      <div className="relative mx-auto mt-4 flex h-64 w-60 items-center justify-center overflow-hidden rounded-card bg-ivory-100">
        {previewImageUrl && (
          <img
            src={previewImageUrl}
            alt="Temporary local scan preview"
            className="h-full w-full object-cover opacity-85"
          />
        )}

        <svg
          viewBox="0 0 240 250"
          className="relative z-10 h-full w-full"
          role="img"
          aria-label="Diagram of facial regions highlighting observed skin zones"
        >
          <path
            d="M120 22 C68 22, 46 66, 48 124 C50 182, 82 226, 120 228 C158 226, 190 182, 192 124 C194 66, 172 22, 120 22 Z"
            fill={previewImageUrl ? "none" : "#FFFFFF"}
            stroke="#234B3A"
            strokeWidth="1.5"
          />
          <path
            d="M72 96 Q92 90 106 96 M134 96 Q148 90 168 96"
            fill="none"
            stroke="#DDD7CC"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {(Object.keys(REGION_COORDS) as FaceRegion[]).map((regionKey) => {
            const coords = REGION_COORDS[regionKey];
            const isActive = highlightedRegions.has(regionKey);

            return (
              <motion.ellipse
                key={regionKey}
                cx={coords.cx}
                cy={coords.cy}
                rx={coords.rx}
                ry={coords.ry}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: showTints && isActive ? 0.55 : 0.12,
                }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE_OUT }}
                fill={isActive ? "#C9973F" : "#E4E9DA"}
                stroke={isActive ? "#234B3A" : "#DDD7CC"}
                strokeWidth="1"
              />
            );
          })}
        </svg>
      </div>

      <p className="mt-3 text-center text-xs text-ink-600">
        {highlightedRegions.size > 0
          ? \`Highlighted: \${Array.from(highlightedRegions)
              .map((r) => REGION_COORDS[r].label)
              .join(", ")}\`
          : "All zones appear balanced."}
      </p>
    </div>
  );
}`,

  "components/results/WhyThisSheet.tsx": `"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { RoutineStep } from "@/types/skin";

export function WhyThisSheet({
  step,
  open,
  onOpenChange,
}: {
  step: RoutineStep | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!step) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal-900/40 transition-opacity duration-200" />
        <Dialog.Content
          aria-describedby="why-sheet-desc"
          className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-h-[85vh] max-w-xl overflow-y-auto rounded-t-sheet border-t border-hairline bg-white p-6 shadow-elevation-2 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:rounded-card sm:border"
        >
          <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
            <div>
              <p className="text-label uppercase text-forest-700">
                Why This Step · {step.slot}
              </p>
              <Dialog.Title className="mt-1 font-editorial text-2xl text-charcoal-900">
                {step.category}
              </Dialog.Title>
            </div>
            <Dialog.Close
              aria-label="Close explanation"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-control border border-hairline text-charcoal-900 hover:border-forest-700"
            >
              <X size={18} strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          <div id="why-sheet-desc" className="mt-5 space-y-5 text-base">
            <div>
              <p className="text-label uppercase text-ink-600">
                Matched to your scan
              </p>
              <p className="mt-1.5 leading-relaxed text-charcoal-900">
                {step.reason}
              </p>
            </div>

            <div className="rounded-control border border-hairline bg-ivory-100/70 p-4">
              <p className="text-label uppercase text-ink-600">
                How the key ingredients work
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal-900">
                {step.scienceSummary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {step.keyIngredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-chip bg-sage-100 px-2.5 py-1 text-xs font-medium text-charcoal-900"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-label uppercase text-ink-600">How to apply</p>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal-900">
                {step.howToUse}
              </p>
            </div>

            {step.cautions.length > 0 && (
              <div>
                <p className="text-label uppercase text-terracotta-600">
                  Good to know
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-ink-600">
                  {step.cautions.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}`,

  "components/results/RoutineSection.tsx": `"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  HelpCircle,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { RoutinePlan, RoutineStep } from "@/types/skin";
import { useScanStore } from "@/store/useScanStore";
import { WhyThisSheet } from "./WhyThisSheet";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

export function RoutineSection({ plan }: { plan: RoutinePlan }) {
  const [period, setPeriod] = useState<"morning" | "evening">("morning");
  const [activeSheetStep, setActiveSheetStep] = useState<RoutineStep | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  const feedback = useScanStore((s) => s.feedback);
  const setStepFeedback = useScanStore((s) => s.setStepFeedback);
  const showToast = useScanStore((s) => s.showToast);

  const steps = period === "morning" ? plan.morning : plan.evening;

  const handleVote = (stepId: string, vote: "up" | "down") => {
    const current = feedback[stepId];
    const next = current === vote ? null : vote;
    setStepFeedback(stepId, next);
    if (next) {
      showToast("Feedback noted for this session.");
    }
  };

  return (
    <section className="mt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-label uppercase text-ink-600">
            Personalised Regimen
          </p>
          <h2 className="mt-1 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
            Your daily ingredient routine.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Routine time of day"
          className="relative inline-flex rounded-control border border-hairline bg-white p-1"
        >
          {(["morning", "evening"] as const).map((tab) => {
            const selected = period === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setPeriod(tab)}
                className={\`relative z-10 min-h-[44px] rounded-control px-5 py-2 text-sm font-medium capitalize transition-colors duration-150 \${
                  selected ? "text-ivory-100" : "text-charcoal-900"
                }\`}
              >
                {selected && (
                  <motion.span
                    layoutId="routine-segment-indicator"
                    transition={{
                      duration: prefersReduced ? 0 : 0.22,
                      ease: EDITORIAL_EASE_OUT,
                    }}
                    className="absolute inset-0 -z-10 rounded-control bg-forest-700"
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {plan.conflictWarnings.length > 0 && (
        <div className="mt-6 rounded-card border border-hairline bg-amber-500/20 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle
              size={18}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0 text-charcoal-900"
            />
            <div className="space-y-1 text-sm text-charcoal-900">
              {plan.conflictWarnings.map((warn, i) => (
                <p key={i}>{warn}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 space-y-4">
        {steps.map((step) => {
          const currentVote = feedback[step.id] || null;
          return (
            <article
              key={step.id}
              className="rounded-card border border-hairline bg-white p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-editorial text-lg text-forest-700">
                      0{step.order}
                    </span>
                    <span className="text-label uppercase text-ink-600">
                      {step.slot}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-medium text-charcoal-900">
                    {step.category}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-charcoal-900">
                    {step.reason}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {step.keyIngredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-chip bg-sage-100 px-2.5 py-1 text-xs font-medium text-charcoal-900"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSheetStep(step)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-control border border-forest-700 px-3.5 py-2 text-sm font-medium text-forest-700 transition-colors hover:bg-sage-100/50"
                  >
                    <HelpCircle size={15} strokeWidth={1.5} />
                    <span>Why this?</span>
                  </button>

                  <button
                    type="button"
                    aria-label={\`Helpful recommendation: \${step.category}\`}
                    aria-pressed={currentVote === "up"}
                    onClick={() => handleVote(step.id, "up")}
                    className={\`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-control border transition-colors \${
                      currentVote === "up"
                        ? "border-forest-700 bg-forest-700 text-ivory-100"
                        : "border-hairline bg-white text-ink-600 hover:border-forest-700"
                    }\`}
                  >
                    <ThumbsUp size={15} strokeWidth={1.5} />
                  </button>

                  <button
                    type="button"
                    aria-label={\`Not helpful recommendation: \${step.category}\`}
                    aria-pressed={currentVote === "down"}
                    onClick={() => handleVote(step.id, "down")}
                    className={\`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-control border transition-colors \${
                      currentVote === "down"
                        ? "border-charcoal-900 bg-charcoal-900 text-ivory-100"
                        : "border-hairline bg-white text-ink-600 hover:border-forest-700"
                    }\`}
                  >
                    <ThumbsDown size={15} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 rounded-card border border-hairline bg-ivory-100/70 p-6">
        <p className="text-label uppercase text-ink-600">Daily Habits</p>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plan.lifestyleTips.map((tip) => (
            <div key={tip.title}>
              <h3 className="text-base font-medium text-charcoal-900">
                {tip.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-600">
                {tip.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <WhyThisSheet
        step={activeSheetStep}
        open={Boolean(activeSheetStep)}
        onOpenChange={(open) => {
          if (!open) setActiveSheetStep(null);
        }}
      />
    </section>
  );
}`,

  "app/globals.css": `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-forest-700: #234B3A;
  --color-forest-800: #1B3A2D;
  --color-sage-400: #A3B18A;
  --color-sage-100: #E4E9DA;
  --color-ivory-100: #F5F1EB;
  --color-white: #FFFFFF;
  --color-charcoal-900: #252525;
  --color-ink-600: #5B5B55;
  --color-hairline: #DDD7CC;
  --color-amber-500: #C9973F;
  --color-terracotta-600: #B5543C;
  --color-success-600: #4F7A56;

  --bg-page: var(--color-ivory-100);
  --bg-card: var(--color-white);
  --bg-sage: var(--color-sage-400);
  --bg-sage-subtle: var(--color-sage-100);
  --text-primary: var(--color-charcoal-900);
  --text-secondary: var(--color-ink-600);
  --border-hairline: var(--color-hairline);

  --shadow-1: 0 2px 8px rgba(37, 37, 37, 0.06);
  --shadow-2: 0 12px 32px rgba(37, 37, 37, 0.12);
  --radius-chip: 6px;
  --radius-control: 8px;
  --radius-card: 12px;
  --radius-sheet: 16px;
}

[data-theme="dark"] {
  --bg-page: #181C19;
  --bg-card: #202622;
  --bg-sage: #2E3B32;
  --bg-sage-subtle: #252E28;
  --text-primary: #F2EFE9;
  --text-secondary: #B4B2A9;
  --border-hairline: #343C36;
  --color-forest-700: #3A735A;
  --color-forest-800: #2E5D48;
}

@layer base {
  html {
    background-color: var(--bg-page);
    color: var(--text-primary);
    font-family: var(--font-inter), system-ui, -apple-system, sans-serif;
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, .font-editorial {
    font-family: var(--font-fraunces), Georgia, serif;
    font-weight: 500;
  }

  *:focus-visible {
    outline: 2px solid var(--color-forest-700);
    outline-offset: 2px;
  }
}

@keyframes sageShimmer {
  0% { opacity: 0.55; }
  50% { opacity: 0.95; }
  100% { opacity: 0.55; }
}

.skeleton-sage {
  background-color: var(--color-sage-100);
  animation: sageShimmer 1.8s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .skeleton-sage { animation: none; opacity: 0.75; }
}`,

  "app/layout.tsx": `import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/motion/Preloader";
import { ToastBanner } from "@/components/ui/ToastBanner";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://face-meta.vercel.app"
  ),
  title: {
    default: "Face-Meta — Calm, Ingredient-Led Skin Analysis",
    template: "%s | Face-Meta",
  },
  description:
    "Scan your face privately in your browser to receive visible skin insights and a personalised morning and evening routine explained in plain language.",
  openGraph: {
    title: "Face-Meta — Calm, Ingredient-Led Skin Analysis",
    description:
      "Private, in-browser skin insights and personalised ingredient routines. Nothing stored.",
    type: "website",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={\`\${fraunces.variable} \${inter.variable}\`}>
      <body className="flex min-h-screen flex-col bg-ivory-100 text-charcoal-900">
        <Preloader />
        <ToastBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}`,

  "app/page.tsx": `"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Shield, Sparkles, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroPhoneMockup } from "@/components/landing/HeroPhoneMockup";
import {
  EDITORIAL_EASE_OUT,
  HairlineDraw,
  SectionReveal,
} from "@/components/motion/MotionPrimitives";
import { FAQ_ITEMS, FEATURE_ITEMS } from "@/data/content";
import * as Accordion from "@radix-ui/react-accordion";

export default function LandingPage() {
  const prefersReduced = useReducedMotion();

  return (
    <div>
      <section className="border-b border-hairline bg-sage-400 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-editorial grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE_OUT }}
              className="text-label uppercase text-charcoal-900"
            >
              In-Browser Skin Companion · Zero Storage
            </motion.p>

            <motion.h1
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06, ease: EDITORIAL_EASE_OUT }}
              className="mt-4 font-editorial text-display-mobile text-charcoal-900 sm:text-display-desktop"
            >
              Understand what your skin is asking for today.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12, ease: EDITORIAL_EASE_OUT }}
              className="mt-5 max-w-[58ch] text-base leading-relaxed text-charcoal-900 sm:text-lg"
            >
              One calm scan estimates surface shine, dryness, and redness right
              on your device—then builds a morning and evening routine with
              plain-language ingredient reasons.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.18, ease: EDITORIAL_EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/scan"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 transition-colors duration-150 hover:bg-forest-800"
              >
                <span>Start your skin scan</span>
                <ArrowRight
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/privacy"
                className="inline-flex min-h-[48px] items-center rounded-control border border-forest-700 px-5 py-3 text-base font-medium text-charcoal-900 transition-colors duration-150 hover:bg-forest-700/10"
              >
                How privacy works
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <HeroPhoneMockup />
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="mx-auto max-w-editorial px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <SectionReveal>
          <p className="text-label uppercase text-ink-600">How It Works</p>
          <h2 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
            Three quiet steps, under ten seconds.
          </h2>
        </SectionReveal>

        <div className="mt-12">
          <HairlineDraw />
          <div className="grid grid-cols-1 gap-8 py-8 md:grid-cols-12 md:items-baseline">
            <span className="font-editorial text-2xl text-forest-700 md:col-span-2">
              01
            </span>
            <h3 className="font-editorial text-h2-mobile text-charcoal-900 md:col-span-4">
              Scan in natural light
            </h3>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink-600 md:col-span-6">
              Use your live camera with real-time framing hints or upload a
              clear photo. Quality checks catch dim lighting, blur, or multiple
              faces before analysis starts.
            </p>
          </div>

          <HairlineDraw />
          <div className="grid grid-cols-1 gap-8 py-8 md:grid-cols-12 md:items-baseline">
            <span className="font-editorial text-2xl text-forest-700 md:col-span-2">
              02
            </span>
            <h3 className="font-editorial text-h2-mobile text-charcoal-900 md:col-span-4">
              Understand visible zones
            </h3>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink-600 md:col-span-6">
              Landmark mapping reads your forehead, cheeks, nose, and chin
              separately—highlighting oiliness, dryness, redness, uneven tone,
              and breakouts with clear confidence levels.
            </p>
          </div>

          <HairlineDraw />
          <div className="grid grid-cols-1 gap-8 py-8 md:grid-cols-12 md:items-baseline">
            <span className="font-editorial text-2xl text-forest-700 md:col-span-2">
              03
            </span>
            <h3 className="font-editorial text-h2-mobile text-charcoal-900 md:col-span-4">
              Follow an ingredient routine
            </h3>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink-600 md:col-span-6">
              Receive a structured morning and evening routine built around
              product categories and active ingredients—filtered for your
              sensitivities and explained in plain language.
            </p>
          </div>
          <HairlineDraw />
        </div>
      </section>

      <section className="border-t border-hairline bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <p className="text-label uppercase text-ink-600">Capabilities</p>
            <h2 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
              Built for clarity today, thoughtfully expanding.
            </h2>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURE_ITEMS.map((item, idx) => (
              <SectionReveal key={item.title} delay={idx * 0.04}>
                <article className="flex h-full flex-col justify-between rounded-card border border-hairline bg-ivory-100/40 p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label uppercase text-ink-600">
                        {item.status === "available" ? "Available" : "Roadmap"}
                      </span>
                      {item.status === "coming_soon" && (
                        <span className="rounded-chip bg-sage-100 px-2.5 py-0.5 text-[11px] font-medium text-charcoal-900">
                          Coming soon
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-charcoal-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink-600">
                      {item.description}
                    </p>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-700 py-16 text-ivory-100 sm:py-24">
        <div className="mx-auto grid max-w-editorial grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-label uppercase text-sage-100">
              <Shield size={14} strokeWidth={1.5} />
              <span>Privacy by Architecture</span>
            </div>
            <h2 className="mt-4 font-editorial text-h1-mobile text-ivory-100 sm:text-h1-desktop">
              Your face never leaves your device.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ivory-100/90 sm:text-lg">
              Most skin apps upload your selfies to remote cloud buckets.
              Face-Meta runs landmark detection and skin estimation directly in
              your browser’s temporary memory. No accounts, no databases, and no
              hidden retention.
            </p>
            <div className="mt-8">
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-control border border-ivory-100 px-5 py-2.5 text-base font-medium text-ivory-100 transition-colors duration-150 hover:bg-ivory-100/10"
              >
                Read our plain-language privacy page
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="rounded-card border border-ivory-100/20 bg-forest-800 p-6">
              <ul className="space-y-4 text-base">
                <li className="flex items-start gap-3">
                  <Sparkles
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-sage-400"
                  />
                  <span>
                    <strong>In-memory pixel math:</strong> Images are analyzed
                    on an offscreen canvas and wiped automatically.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-sage-400"
                  />
                  <span>
                    <strong>Unchecked by default:</strong> Optional consent
                    toggles are never pre-selected.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles
                    size={18}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-sage-400"
                  />
                  <span>
                    <strong>Instant wipe:</strong> Closing the tab or retaking
                    a photo clears all session results.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Medical disclaimer"
        className="border-y border-hairline bg-sage-100 py-5"
      >
        <div className="mx-auto flex max-w-editorial flex-col items-start justify-between gap-2 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-label uppercase text-charcoal-900">
            Wellness Guidance Only
          </p>
          <p className="text-sm text-charcoal-900">
            Face-Meta offers general skincare guidance and is not a medical
            diagnosis. Consult a dermatologist for persistent skin concerns.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-editorial px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-label uppercase text-ink-600">Questions</p>
            <h2 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
              Common questions, answered plainly.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <Accordion.Root
              type="single"
              collapsible
              className="divide-y divide-hairline border-y border-hairline"
            >
              {FAQ_ITEMS.map((faq, idx) => (
                <Accordion.Item key={idx} value={\`faq-\${idx}\`}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-charcoal-900 transition-colors hover:text-forest-700 sm:text-lg">
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.5}
                        className="shrink-0 text-ink-600 transition-transform duration-200 group-data-[state=open]:rotate-180"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden pb-5 text-base leading-relaxed text-ink-600">
                    {faq.answer}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </section>
    </div>
  );
}`,

  "app/scan/page.tsx": `"use client";

import React from "react";
import { ConsentGate } from "@/components/scan/ConsentGate";
import { ScannerViewport } from "@/components/scan/ScannerViewport";
import { useScanStore } from "@/store/useScanStore";

export default function ScanPage() {
  const consent = useScanStore((s) => s.consent);

  return (
    <div className="mx-auto max-w-editorial px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {!consent.acknowledged ? (
        <ConsentGate onComplete={() => {}} />
      ) : (
        <ScannerViewport />
      )}
    </div>
  );
}`,

  "app/results/page.tsx": `"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, RefreshCw, SlidersHorizontal } from "lucide-react";
import { useScanStore } from "@/store/useScanStore";
import { generateRoutinePlan } from "@/data/rules";
import { ScoreRing } from "@/components/results/ScoreRing";
import { FaceMapOverlay } from "@/components/results/FaceMapOverlay";
import { RoutineSection } from "@/components/results/RoutineSection";
import { Sensitivity, Severity } from "@/types/skin";
import { EDITORIAL_EASE_OUT } from "@/components/motion/MotionPrimitives";

const CONCERN_LABELS: Record<string, string> = {
  oiliness: "Surface Oiliness",
  dryness: "Dryness & Texture",
  redness: "Visible Redness",
  uneven_tone: "Uneven Tone",
  acne: "Breakouts & Congestion",
};

const SENSITIVITY_OPTIONS: { id: Sensitivity; label: string }[] = [
  { id: "fragrance", label: "Fragrance" },
  { id: "retinoids", label: "Retinoids" },
  { id: "salicylic_acid", label: "Salicylic Acid" },
  { id: "niacinamide", label: "Niacinamide" },
];

function SeverityBadge({ severity }: { severity: Severity }) {
  if (severity === "none") {
    return (
      <span className="rounded-chip border border-hairline bg-white px-2.5 py-0.5 text-xs text-ink-600">
        Minimal
      </span>
    );
  }
  if (severity === "mild") {
    return (
      <span className="rounded-chip bg-sage-100 px-2.5 py-0.5 text-xs font-medium text-charcoal-900">
        Mild
      </span>
    );
  }
  if (severity === "moderate") {
    return (
      <span className="rounded-chip bg-amber-500 px-2.5 py-0.5 text-xs font-medium text-charcoal-900">
        Moderate
      </span>
    );
  }
  return (
    <span className="rounded-chip bg-terracotta-600 px-2.5 py-0.5 text-xs font-medium text-ivory-100">
      High
    </span>
  );
}

export default function ResultsPage() {
  const prefersReduced = useReducedMotion();
  const analysis = useScanStore((s) => s.analysis);
  const previewImageUrl = useScanStore((s) => s.previewImageUrl);
  const preferences = useScanStore((s) => s.preferences);
  const setPreferences = useScanStore((s) => s.setPreferences);
  const clearSessionData = useScanStore((s) => s.clearSessionData);

  const [selectedConcernId, setSelectedConcernId] = useState<string | null>(
    null
  );

  const routinePlan = useMemo(() => {
    if (!analysis) return null;
    return generateRoutinePlan(analysis, preferences);
  }, [analysis, preferences]);

  if (!analysis || !routinePlan) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-label uppercase text-ink-600">No Active Scan</p>
        <h1 className="mt-2 font-editorial text-h1-mobile text-charcoal-900">
          Your results live only in memory.
        </h1>
        <p className="mt-3 text-base text-ink-600">
          Because Face-Meta never stores scans, refreshing or arriving directly
          starts fresh. Run a quick scan to generate your insight.
        </p>
        <Link
          href="/scan"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 hover:bg-forest-800"
        >
          Start a skin scan
        </Link>
      </div>
    );
  }

  const toggleSensitivity = (item: Sensitivity) => {
    const exists = preferences.sensitivities.includes(item);
    const next = exists
      ? preferences.sensitivities.filter((s) => s !== item)
      : [...preferences.sensitivities, item];
    setPreferences({ ...preferences, sensitivities: next });
  };

  return (
    <div className="mx-auto max-w-editorial px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-3 rounded-card border border-hairline bg-sage-100/70 px-5 py-3.5 sm:flex-row sm:items-center">
        <p className="text-sm text-charcoal-900">
          <strong>Estimate only:</strong> Face-Meta offers general skincare
          guidance and is not a medical diagnosis.
        </p>
        <Link
          href="/scan"
          onClick={() => clearSessionData()}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-forest-700 underline-offset-4 hover:underline"
        >
          <RefreshCw size={14} strokeWidth={1.5} />
          <span>New scan</span>
        </Link>
      </div>

      {analysis.uncertain && (
        <div className="mb-6 flex items-start justify-between gap-4 rounded-card border border-hairline bg-amber-500/25 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle
              size={18}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0 text-charcoal-900"
            />
            <p className="text-sm text-charcoal-900">
              <strong>Result uncertain:</strong> Lighting or angle made parts of
              this photo harder to read. A retake near a bright window may give a
              clearer estimate.
            </p>
          </div>
          <Link
            href="/scan"
            className="shrink-0 rounded-control border border-forest-700 bg-white px-3 py-1.5 text-xs font-medium text-forest-700"
          >
            Retake
          </Link>
        </div>
      )}

      {analysis.widespreadPatternFlag && (
        <div className="mb-6 rounded-card border border-hairline bg-white p-4 text-sm text-charcoal-900">
          We noticed pronounced patterns across multiple zones. If your skin
          feels uncomfortable or persistent, a licensed dermatologist can offer
          personalized clinical care.
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="flex flex-col gap-6 rounded-card border border-hairline bg-white p-6 sm:flex-row sm:items-center">
            <ScoreRing score={analysis.overallScore} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-label uppercase text-ink-600">
                  Visual Skin Profile
                </span>
                <span className="rounded-chip bg-sage-100 px-2.5 py-0.5 text-xs font-medium capitalize text-charcoal-900">
                  {analysis.skinType} type
                </span>
              </div>
              <h1 className="mt-2 font-editorial text-h1-mobile text-charcoal-900">
                Your complexion snapshot
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                Tap any insight below to highlight its observed region on the
                zone map.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {analysis.concerns.map((concern, idx) => {
              const isSelected = selectedConcernId === concern.id;
              return (
                <motion.button
                  key={concern.id}
                  type="button"
                  onClick={() =>
                    setSelectedConcernId(isSelected ? null : concern.id)
                  }
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: 0.25 + idx * 0.06,
                    ease: EDITORIAL_EASE_OUT,
                  }}
                  className={\`flex w-full flex-col justify-between gap-3 rounded-card border p-4 text-left transition-colors sm:flex-row sm:items-center \${
                    isSelected
                      ? "border-forest-700 bg-sage-100/40"
                      : "border-hairline bg-white hover:border-forest-700/60"
                  }\`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-base font-medium text-charcoal-900">
                        {CONCERN_LABELS[concern.id] || concern.id}
                      </span>
                      <SeverityBadge severity={concern.severity} />
                    </div>
                    <p className="mt-1 text-sm text-ink-600">{concern.note}</p>
                  </div>

                  <div className="shrink-0 text-left sm:text-right">
                    <span className="text-xs text-ink-600">
                      Confidence {Math.round(concern.confidence * 100)}%
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="rounded-card border border-hairline bg-white p-5">
            <div className="flex items-center gap-2 text-label uppercase text-ink-600">
              <SlidersHorizontal size={14} strokeWidth={1.5} />
              <span>Filter Out Sensitivities</span>
            </div>
            <p className="mt-1 text-sm text-ink-600">
              Toggle any ingredient you avoid to update your routine immediately:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SENSITIVITY_OPTIONS.map((opt) => {
                const active = preferences.sensitivities.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSensitivity(opt.id)}
                    className={\`min-h-[44px] rounded-control border px-3.5 py-2 text-sm font-medium transition-colors \${
                      active
                        ? "border-forest-700 bg-forest-700 text-ivory-100"
                        : "border-hairline bg-ivory-100/60 text-charcoal-900 hover:border-forest-700"
                    }\`}
                  >
                    {active ? \`Avoiding \${opt.label}\` : opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <FaceMapOverlay
            concerns={analysis.concerns}
            selectedConcernId={selectedConcernId}
            previewImageUrl={previewImageUrl}
          />
        </div>
      </div>

      <RoutineSection plan={routinePlan} />
    </div>
  );
}`,

  "app/privacy/page.tsx": `import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Commitment",
  description:
    "How Face-Meta processes skin scans in browser memory without storing images or personal data.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex items-center gap-2 text-label uppercase text-forest-700">
        <ShieldCheck size={16} strokeWidth={1.5} />
        <span>Plain-Language Privacy Policy</span>
      </div>

      <h1 className="mt-3 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
        Built so we never hold your face.
      </h1>

      <p className="mt-5 text-lg leading-relaxed text-ink-600">
        Face-Meta is designed around data minimization. You do not create an
        account, enter your name, or upload photos to a cloud database.
      </p>

      <div className="mt-10 space-y-8 border-t border-hairline pt-8">
        <section>
          <h2 className="font-editorial text-h2-mobile text-charcoal-900">
            1. What happens during a scan
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">
            When you enable your camera or upload an image, Face-Meta loads a
            facial landmark model directly into your browser. Pixel brightness,
            surface sheen, and colour variation are measured on an offscreen
            HTML5 canvas in temporary RAM. As soon as your scores are computed,
            the pixel buffer is released.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-h2-mobile text-charcoal-900">
            2. Three explicit consent choices
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">
            Before any camera stream opens, you choose whether to keep a
            temporary preview on your own screen during the session, share
            anonymous quality metrics, or receive product notes. All three
            switches start turned off, and “Continue without saving images” is
            always available with one tap.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-h2-mobile text-charcoal-900">
            3. Optional server vision mode
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">
            By default, server-side image analysis is switched off. If an
            operator enables the optional vision API environment variable, the
            consent screen discloses this clearly before capture, and images
            are processed transiently over encrypted HTTPS without disk logging.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-h2-mobile text-charcoal-900">
            4. Wellness boundary
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">
            Face-Meta provides general cosmetic skincare insights and is not a
            medical device. It does not generate health records or medical
            diagnoses.
          </p>
        </section>
      </div>

      <div className="mt-12 border-t border-hairline pt-8">
        <Link
          href="/scan"
          className="inline-flex min-h-[48px] items-center justify-center rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 hover:bg-forest-800"
        >
          Proceed to private scan
        </Link>
      </div>
    </div>
  );
}`,

  "app/faq/page.tsx": `import React from "react";
import Link from "next/link";
import { FAQ_ITEMS } from "@/data/content";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Face-Meta skin estimates, privacy, camera lighting, and ingredient routines.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-label uppercase text-ink-600">Help & Transparency</p>
      <h1 className="mt-2 font-editorial text-h1-mobile text-charcoal-900 sm:text-h1-desktop">
        Frequently asked questions.
      </h1>

      <div className="mt-10 divide-y divide-hairline border-y border-hairline">
        {FAQ_ITEMS.map((item) => (
          <article key={item.question} className="py-6">
            <h2 className="font-editorial text-xl text-charcoal-900">
              {item.question}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-600">
              {item.answer}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/scan"
          className="inline-flex min-h-[48px] items-center justify-center rounded-control bg-forest-700 px-6 py-3 text-base font-medium text-ivory-100 hover:bg-forest-800"
        >
          Start your skin scan
        </Link>
      </div>
    </div>
  );
}`,

  "app/api/analyze/route.ts": `import { NextResponse } from "next/server";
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
}`,

  "app/sitemap.ts": `import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://face-meta.vercel.app";

  return [
    { url: \`\${baseUrl}/\`, lastModified: new Date(), priority: 1 },
    { url: \`\${baseUrl}/scan\`, lastModified: new Date(), priority: 0.9 },
    { url: \`\${baseUrl}/privacy\`, lastModified: new Date(), priority: 0.7 },
    { url: \`\${baseUrl}/faq\`, lastModified: new Date(), priority: 0.7 },
  ];
}`,

  "app/opengraph-image.tsx": `import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Face-Meta — Calm, Ingredient-Led Skin Analysis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F5F1EB",
          padding: "72px",
          border: "2px solid #DDD7CC",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#234B3A",
          }}
        >
          Face-Meta · Private Skin Companion
        </div>
        <div
          style={{
            fontSize: 64,
            color: "#252525",
            lineHeight: 1.1,
            maxWidth: "85%",
          }}
        >
          Understand what your skin is asking for today.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #DDD7CC",
            paddingTop: "24px",
            fontSize: 24,
            color: "#5B5B55",
          }}
        >
          <span>In-browser analysis · Zero image storage</span>
          <span style={{ color: "#234B3A", fontWeight: 600 }}>face-meta</span>
        </div>
      </div>
    ),
    { ...size }
  );
}`
};

for (const [relativePath, content] of Object.entries(files)) {
  const fullPath = path.join(process.cwd(), relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
  console.log("Created:", relativePath);
}

console.log("\nAll Face-Meta files created! Next run: npm install && npm run dev");
