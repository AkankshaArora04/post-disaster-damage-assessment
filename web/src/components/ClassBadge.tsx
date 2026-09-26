import { CLASS_COLORS, CLASS_SHORT, type DamageClass } from "@/data/classes";

export function ClassBadge({ cls }: { cls: DamageClass }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-md border border-white/10 px-2.5 py-1 text-sm font-medium"
      style={{ backgroundColor: `${CLASS_COLORS[cls]}22`, color: CLASS_COLORS[cls] }}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: CLASS_COLORS[cls] }}
      />
      {CLASS_SHORT[cls]}
    </span>
  );
}
