import type { Metadata } from "next";
import { PageHeader, SectionShell } from "@/components/PageHeader";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { project } from "@/data/project";

export const metadata: Metadata = { title: "Model" };

const config = [
  { k: "Backbone", v: "ResNet18 (Siamese)" },
  { k: "Fusion", v: "Absolute feature difference" },
  { k: "Head", v: "512 → 256 → 4" },
  { k: "Optimizer", v: "AdamW" },
  { k: "Learning rate", v: "1e-4" },
  { k: "Weight decay", v: "1e-4" },
  { k: "Loss", v: "Cross-Entropy" },
  { k: "Input size", v: "224 × 224" },
];

export default function ModelPage() {
  return (
    <SectionShell>
      <PageHeader
        eyebrow="Architecture"
        title="Siamese ResNet18"
        subtitle="Shared-weight twin encoders compare pre- and post-event features for four-class damage prediction."
      />

      <ArchitectureDiagram />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {config.map((c) => (
          <div key={c.k} className="surface rounded-xl p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-mute">{c.k}</p>
            <p className="mt-2 text-sm font-medium text-ink">{c.v}</p>
          </div>
        ))}
      </div>

      <ul className="mt-8 space-y-2 text-sm text-mute">
        {project.model.notes.map((n) => (
          <li key={n} className="flex gap-2">
            <span className="text-cyan">▸</span>
            <span>{n}</span>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
