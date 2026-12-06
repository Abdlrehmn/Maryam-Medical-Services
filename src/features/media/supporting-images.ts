export type SupportingImageKey = "corridor" | "clinicalRoom";

export const supportingImages: Record<SupportingImageKey, { alt: string; caption: string }> = {
  corridor: {
    alt: "Original architectural illustration of a quiet modern healthcare corridor.",
    caption: "Healthcare environments · contextual illustration",
  },
  clinicalRoom: {
    alt: "Original architectural illustration of an empty, bright clinical room.",
    caption: "Care settings · contextual illustration",
  },
};
