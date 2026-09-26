"use client";

import { DAMAGE_CLASSES, CLASS_COLORS, type DamageClass } from "@/data/classes";

export function ProbabilityBars({
  probabilities,
  highlight,
}: {
  probabilities: Record<DamageClass, number>;
  highlight: DamageClass;
}) {
  return (
    <div className="space-y-3">
      {DAMAGE_CLASSES.map((cls, i) => {
        const value = probabilities[cls];
        const active = cls === highlight;
        return (
          <div key={cls}>
            <div className="mb-1 flex items-baseline justify-between text-sm">
              <span className={active ? "text-ink font-medium" : "text-mute"}>{cls}</span>
              <span className="tabular-nums text-mute">{value.toFixed(1)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-sm bg-white/10">
              <div
                className="animate-bar h-full origin-left rounded-sm"
                style={{
                  width: `${value}%`,
                  backgroundColor: CLASS_COLORS[cls],
                  animationDelay: `${i * 80}ms`,
                  opacity: active ? 1 : 0.55,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
