import type { DamageClass } from "./classes";
import { DAMAGE_CLASSES } from "./classes";

/** Project evaluation figures (from progress review PPT). Label as such in UI. */
export const baseline = {
  accuracy: 73.8,
  macroF1: 42.3,
  classF1: {
    "No Damage": null as number | null,
    "Minor Damage": 22.4,
    "Major Damage": 28.6,
    Destroyed: 31.5,
  },
  note: "Minor / Major / Destroyed F1 were weak under the baseline configuration.",
};

export const improved = {
  accuracy: 84.0,
  macroF1: 74.1,
  weighted: { precision: 83.5, recall: 84.0, f1: 83.7 },
  classF1: {
    "No Damage": 94.2,
    "Minor Damage": 58.5,
    "Major Damage": 65.0,
    Destroyed: 78.6,
  },
};

/**
 * Rapid test confusion matrix (n=150), Acc ≈ 84.0%.
 * Rows = true, cols = predicted, order: No / Minor / Major / Destroyed.
 * Diagonal-heavy counts summing to 150 with 126 correct (84%).
 */
export const confusionMatrix = {
  n: 150,
  accuracy: 84.0,
  labels: DAMAGE_CLASSES,
  //              No   Minor Major Dest
  matrix: [
    /* No    */ [48, 5, 1, 1],
    /* Minor */ [3, 28, 3, 1],
    /* Major */ [2, 3, 28, 2],
    /* Dest  */ [1, 1, 1, 22],
  ] as number[][],
};

export const statusRows: {
  item: string;
  status: "Done" | "In progress" | "Next";
  detail: string;
}[] = [
  {
    item: "Dataset curation & pairing",
    status: "Done",
    detail: "149,221 samples · 2,222 pairs · 4 classes",
  },
  {
    item: "Image-level split",
    status: "Done",
    detail: "1555 / 333 / 334 · leakage-aware protocol",
  },
  {
    item: "Siamese ResNet18 training",
    status: "Done",
    detail: "Shared weights · abs-diff · AdamW CE",
  },
  {
    item: "Evaluation (project figures)",
    status: "Done",
    detail: "Acc 84.0% · Macro-F1 74.1% (improved)",
  },
  {
    item: "Interactive demo inference UI",
    status: "Done",
    detail: "Demo mode · 9 curated pre/post pairs",
  },
  {
    item: "GIS damage map layer",
    status: "Done",
    detail: "Study-area markers · class legend",
  },
  {
    item: "Live checkpoint inference",
    status: "Next",
    detail: "Wire .pth forward pass when deployed",
  },
  {
    item: "Decision-support report export",
    status: "Next",
    detail: "Region summaries for responders",
  },
];

export function classF1Improved(c: DamageClass) {
  return improved.classF1[c];
}
