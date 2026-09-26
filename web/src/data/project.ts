export const project = {
  title:
    "AI-Assisted Post-Disaster Infrastructure Damage Assessment and Decision Support using Multi-Temporal Satellite Imagery",
  shortTitle: "Post-Disaster Damage Assessment",
  acronym: "PDDA",
  team: ["Akanksha", "Janvi", "Bhoomi"],
  department: "Information Technology",
  institute: "Maharaja Surajmal Institute of Technology, New Delhi",
  guide: "Dr. Tripti Rathee",
  mapCenter: { lat: 27.1618, lon: 56.2251 } as const,
  mapLabel: "Iran port study area · 27°09'42.53\"N 56°13'30.51\"E",
  model: {
    backbone: "Siamese ResNet18",
    notes: [
      "Shared encoder weights across pre/post branches",
      "Absolute feature difference fusion",
      "Classifier head: 512 → 256 → 4",
      "Optimizer: AdamW (lr 1e-4, weight decay 1e-4)",
      "Loss: Cross-Entropy · Input: 224×224",
    ],
  },
  dataset: {
    raw: 162_787,
    cleaned: 149_221,
    pairs: 2_222,
    classes: 4,
    split: { train: 1555, val: 333, test: 334 },
    splitNote:
      "Image-level split is emphasized to reduce spatial leakage between train and evaluation sets.",
  },
} as const;
