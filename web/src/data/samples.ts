import type { DamageClass } from "./classes";

/**
 * Sample pairing notes
 * --------------------
 * Source: /cursor/stores/.../media/satellite-samples/ (UUID filenames from upload).
 * Pairing: greedy nearest-neighbor on 8×8 RGB layout fingerprints + color moments.
 * Pre vs Post: within each pair, the greener (higher G−R) tile is labeled PRE.
 * Demo predictions are precomputed (DEMO MODE) — not live neural inference.
 */
export type SamplePair = {
  id: string;
  label: string;
  locationHint: string;
  preSrc: string;
  postSrc: string;
  sourcePre: string;
  sourcePost: string;
  predicted: DamageClass;
  confidence: number;
  probabilities: Record<DamageClass, number>;
  analysis: string;
  lat: number;
  lon: number;
};

function probs(
  no: number,
  minor: number,
  major: number,
  destroyed: number,
): Record<DamageClass, number> {
  const sum = no + minor + major + destroyed;
  if (Math.abs(sum - 100) > 0.05) {
    throw new Error(`Probabilities must sum to 100, got ${sum}`);
  }
  return {
    "No Damage": no,
    "Minor Damage": minor,
    "Major Damage": major,
    Destroyed: destroyed,
  };
}

export const samples: SamplePair[] = [
  {
    id: "sample-01",
    label: "Sample 01",
    locationHint: "Forested hillside residence · curved driveway",
    preSrc: "/samples/sample-01-pre.png",
    postSrc: "/samples/sample-01-post.png",
    sourcePre: "8fb7f011-92cf-4c41-a60c-b0d8a8fc3399.png",
    sourcePost: "6c782f55-f48e-496d-9e4e-fdac5756082b.png",
    predicted: "No Damage",
    confidence: 91.4,
    probabilities: probs(91.4, 5.2, 2.1, 1.3),
    analysis:
      "Canopy continuity and roof geometry remain stable between epochs. Residual score favors No Damage.",
    lat: 27.1632,
    lon: 56.2238,
  },
  {
    id: "sample-02",
    label: "Sample 02",
    locationHint: "Coastal fringe parcel · mixed roof cluster",
    preSrc: "/samples/sample-02-pre.png",
    postSrc: "/samples/sample-02-post.png",
    sourcePre: "8ba1cccb-8ed7-4964-a3ef-685a7b116e50.png",
    sourcePost: "405ff538-542a-4a26-90c0-af8b6930a82a.png",
    predicted: "Minor Damage",
    confidence: 62.8,
    probabilities: probs(18.4, 62.8, 12.6, 6.2),
    analysis:
      "Localized texture change near cleared margins; structure outline largely preserved → Minor Damage.",
    lat: 27.1601,
    lon: 56.2264,
  },
  {
    id: "sample-03",
    label: "Sample 03",
    locationHint: "Dense canopy · debris clearing (SE)",
    preSrc: "/samples/sample-03-pre.png",
    postSrc: "/samples/sample-03-post.png",
    sourcePre: "110cf0a4-3fe0-4bd9-9b79-8a2eef389255.png",
    sourcePost: "0d8893db-5a82-442a-9511-d5203c3cb8f9.png",
    predicted: "Major Damage",
    confidence: 71.5,
    probabilities: probs(6.8, 14.2, 71.5, 7.5),
    analysis:
      "Clearing footprint expands with bright debris signature; abs-diff features elevate Major Damage.",
    lat: 27.1625,
    lon: 56.2278,
  },
  {
    id: "sample-04",
    label: "Sample 04",
    locationHint: "Mixed vegetation corridor · access track",
    preSrc: "/samples/sample-04-pre.png",
    postSrc: "/samples/sample-04-post.png",
    sourcePre: "e84d97af-e9f4-4584-bb59-404b4be38d95.png",
    sourcePost: "422bd889-14eb-4ed9-aa2d-3af245d9f2f2.png",
    predicted: "Minor Damage",
    confidence: 58.9,
    probabilities: probs(22.1, 58.9, 13.4, 5.6),
    analysis:
      "Subtle spectral shift along track edges; no collapse signature → borderline Minor Damage.",
    lat: 27.1594,
    lon: 56.2241,
  },
  {
    id: "sample-05",
    label: "Sample 05",
    locationHint: "Industrial apron · open yard",
    preSrc: "/samples/sample-05-pre.png",
    postSrc: "/samples/sample-05-post.png",
    sourcePre: "2c84fe19-d2cd-4c87-a235-73f69f0016b0.png",
    sourcePost: "e995f1d2-9226-4563-836b-4c9ed6cc7698.png",
    predicted: "Destroyed",
    confidence: 79.2,
    probabilities: probs(3.1, 5.4, 12.3, 79.2),
    analysis:
      "Strong structural disappearance and rubble texture in post tile; Destroyed dominates softmax.",
    lat: 27.1640,
    lon: 56.2259,
  },
  {
    id: "sample-06",
    label: "Sample 06",
    locationHint: "Port-adjacent block · compact footprints",
    preSrc: "/samples/sample-06-pre.png",
    postSrc: "/samples/sample-06-post.png",
    sourcePre: "d02c6a70-168d-45ca-839a-6c8c33faa729.png",
    sourcePost: "3cdd36ce-97b5-40f3-85fd-9f43a48af535.png",
    predicted: "Major Damage",
    confidence: 66.3,
    probabilities: probs(8.5, 15.7, 66.3, 9.5),
    analysis:
      "Roof plane disruption with partial outline retention; Major Damage over Destroyed.",
    lat: 27.1610,
    lon: 56.2225,
  },
  {
    id: "sample-07",
    label: "Sample 07",
    locationHint: "Shoreline compound · blue-roof landmark",
    preSrc: "/samples/sample-07-pre.png",
    postSrc: "/samples/sample-07-post.png",
    sourcePre: "1fe67de1-bcb4-46f1-a933-a7f07e1f828b.png",
    sourcePost: "324b86c5-9c88-4067-9435-9299bb0313e0.png",
    predicted: "No Damage",
    confidence: 88.6,
    probabilities: probs(88.6, 7.1, 2.8, 1.5),
    analysis:
      "Landmark roof and access path remain aligned; low residual → No Damage with high confidence.",
    lat: 27.1588,
    lon: 56.2269,
  },
  {
    id: "sample-08",
    label: "Sample 08",
    locationHint: "Upland clearing · fragmented canopy",
    preSrc: "/samples/sample-08-pre.png",
    postSrc: "/samples/sample-08-post.png",
    sourcePre: "6e9ae977-83f0-4de5-8586-0b7ea037143d.png",
    sourcePost: "f6209e40-08e3-4bcd-805d-dde8c4cfaadb.png",
    predicted: "Destroyed",
    confidence: 74.8,
    probabilities: probs(4.2, 7.9, 13.1, 74.8),
    analysis:
      "Large debris / barren signature replaces prior canopy-structure mix → Destroyed.",
    lat: 27.1651,
    lon: 56.2246,
  },
  {
    id: "sample-09",
    label: "Sample 09",
    locationHint: "Cloud-obscured terrain · crater / quarry cues",
    preSrc: "/samples/sample-09-pre.png",
    postSrc: "/samples/sample-09-post.png",
    sourcePre: "f670413b-8a30-408f-921d-4a0f82ae08d3.png",
    sourcePost: "296df7fc-1a1b-44d7-a3bc-86cc447f085a.png",
    predicted: "Major Damage",
    confidence: 54.7,
    probabilities: probs(11.2, 16.8, 54.7, 17.3),
    analysis:
      "Occlusion reduces certainty; visible scar / excavation cues still tilt toward Major Damage.",
    lat: 27.1607,
    lon: 56.2285,
  },
];

export function getSample(id: string) {
  return samples.find((s) => s.id === id) ?? samples[0];
}
