import { z } from "zod";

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
}