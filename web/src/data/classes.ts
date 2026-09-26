export type DamageClass =
  | "No Damage"
  | "Minor Damage"
  | "Major Damage"
  | "Destroyed";

export const DAMAGE_CLASSES: DamageClass[] = [
  "No Damage",
  "Minor Damage",
  "Major Damage",
  "Destroyed",
];

export const CLASS_COLORS: Record<DamageClass, string> = {
  "No Damage": "#34D399",
  "Minor Damage": "#FBBF24",
  "Major Damage": "#FB923C",
  Destroyed: "#F87171",
};

export const CLASS_SHORT: Record<DamageClass, string> = {
  "No Damage": "No Damage",
  "Minor Damage": "Minor",
  "Major Damage": "Major",
  Destroyed: "Destroyed",
};
