"use client";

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
}));