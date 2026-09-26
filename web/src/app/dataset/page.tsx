import type { Metadata } from "next";
import { PageHeader, SectionShell } from "@/components/PageHeader";
import { project } from "@/data/project";

export const metadata: Metadata = { title: "Dataset & Pipeline" };

const pipeline = [
  {
    step: "01",
    title: "Ingest",
    body: "Multi-temporal satellite tiles aligned to building / parcel footprints.",
  },
  {
    step: "02",
    title: "Clean",
    body: "Filter corrupt / near-empty crops; normalize to model-ready RGB.",
  },
  {
    step: "03",
    title: "Pair",
    body: "Form pre/post pairs for the same location across event epochs.",
  },
  {
    step: "04",
    title: "Split",
    body: "Image-level train/val/test assignment to curb spatial leakage.",
  },
  {
    step: "05",
    title: "Train",
    body: "Siamese ResNet18 on 224×224 pairs with CE loss.",
  },
  {
    step: "06",
    title: "Evaluate",
    body: "Accuracy, Macro-F1, per-class F1, confusion on held-out tiles.",
  },
];

export default function DatasetPage() {
  const { dataset } = project;
  return (
    <SectionShell>
      <PageHeader
        eyebrow="Data"
        title="Dataset & pipeline"
        subtitle="From raw multi-temporal imagery to leakage-aware evaluation splits."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Raw samples" value={dataset.raw.toLocaleString()} />
        <Stat label="After cleaning" value={dataset.cleaned.toLocaleString()} />
        <Stat label="Pre/post pairs" value={dataset.pairs.toLocaleString()} />
        <Stat label="Damage classes" value={String(dataset.classes)} />
      </div>

      <div className="mt-10 surface rounded-xl p-6">
        <h2 className="font-display text-xl text-ink">Train / val / test</h2>
        <div className="mt-5 flex h-4 overflow-hidden rounded-sm">
          <div className="bg-cyan" style={{ width: "70%" }} title="Train" />
          <div className="bg-cyan-soft/70" style={{ width: "15%" }} title="Val" />
          <div className="bg-white/30" style={{ width: "15%" }} title="Test" />
        </div>
        <dl className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
          <div>
            <dt className="text-mute">Train</dt>
            <dd className="tabular-nums text-ink">{dataset.split.train} images</dd>
          </div>
          <div>
            <dt className="text-mute">Validation</dt>
            <dd className="tabular-nums text-ink">{dataset.split.val} images</dd>
          </div>
          <div>
            <dt className="text-mute">Test</dt>
            <dd className="tabular-nums text-ink">{dataset.split.test} images</dd>
          </div>
        </dl>
        <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-mute">
          <span className="text-cyan">Leakage note · </span>
          {dataset.splitNote}
        </p>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-xl text-ink">Preprocessing pipeline</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pipeline.map((p) => (
            <li key={p.step} className="surface rounded-xl p-5">
              <p className="font-display text-cyan text-sm tracking-widest">{p.step}</p>
              <h3 className="mt-2 font-display text-lg text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface rounded-xl p-5">
      <p className="text-[11px] uppercase tracking-[0.18em] text-mute">{label}</p>
      <p className="mt-2 font-display text-3xl tabular-nums text-ink">{value}</p>
    </div>
  );
}
