export const FEATURE_ITEMS = [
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
];