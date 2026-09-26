import type { Metadata } from "next";
import { PageHeader, SectionShell } from "@/components/PageHeader";
import { ConfusionMatrix } from "@/components/ConfusionMatrix";
import { baseline, improved, statusRows } from "@/data/metrics";
import { DAMAGE_CLASSES } from "@/data/classes";

export const metadata: Metadata = { title: "Results" };

export default function ResultsPage() {
  return (
    <SectionShell>
      <PageHeader
        eyebrow="Evaluation"
        title="Results"
        subtitle="Project evaluation figures from the progress review. Baseline vs improved configuration."
      />

      <p className="mb-6 text-xs uppercase tracking-[0.16em] text-mute">
        Figures labelled as project evaluation metrics (not live inference)
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        <MetricPanel
          title="Baseline"
          accent="mute"
          rows={[
            { label: "Accuracy", value: `${baseline.accuracy.toFixed(2)}%` },
            { label: "Macro-F1", value: `${baseline.macroF1.toFixed(2)}%` },
            {
              label: "Minor F1",
              value: `${baseline.classF1["Minor Damage"]}%`,
            },
            {
              label: "Major F1",
              value: `${baseline.classF1["Major Damage"]}%`,
            },
            { label: "Destroyed F1", value: `${baseline.classF1.Destroyed}%` },
          ]}
          note={baseline.note}
        />
        <MetricPanel
          title="Improved"
          accent="cyan"
          rows={[
            { label: "Accuracy", value: `${improved.accuracy.toFixed(2)}%` },
            { label: "Macro-F1", value: `${improved.macroF1.toFixed(2)}%` },
            {
              label: "Weighted P / R / F1",
              value: `${improved.weighted.precision.toFixed(2)} / ${improved.weighted.recall.toFixed(2)} / ${improved.weighted.f1.toFixed(2)}`,
            },
          ]}
        />
      </div>

      <div className="mt-8 surface rounded-xl p-5">
        <h3 className="font-display text-lg text-ink">Per-class F1 (improved)</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DAMAGE_CLASSES.map((c) => (
            <div key={c} className="rounded-lg border border-white/10 bg-deep/40 p-4">
              <p className="text-xs text-mute">{c}</p>
              <p className="mt-1 font-display text-2xl tabular-nums text-cyan">
                {improved.classF1[c].toFixed(2)}%
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <ConfusionMatrix />
      </div>

      <div className="mt-10">
        <h2 className="font-display text-xl text-ink">Project status</h2>
        <div className="mt-4 overflow-x-auto surface rounded-xl">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-mute">
                <th className="px-4 py-3 font-medium">Item</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Detail</th>
              </tr>
            </thead>
            <tbody>
              {statusRows.map((r) => (
                <tr key={r.item} className="border-b border-white/5">
                  <td className="px-4 py-3 text-ink">{r.item}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={r.status} />
                  </td>
                  <td className="px-4 py-3 text-mute">{r.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SectionShell>
  );
}

function MetricPanel({
  title,
  rows,
  note,
  accent,
}: {
  title: string;
  rows: { label: string; value: string }[];
  note?: string;
  accent: "cyan" | "mute";
}) {
  return (
    <div className="surface rounded-xl p-5">
      <h3
        className={`font-display text-lg ${accent === "cyan" ? "text-cyan" : "text-ink"}`}
      >
        {title}
      </h3>
      <dl className="mt-4 space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-4">
            <dt className="text-sm text-mute">{r.label}</dt>
            <dd className="tabular-nums text-sm font-medium text-ink">{r.value}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="mt-4 text-xs leading-relaxed text-mute">{note}</p>}
    </div>
  );
}

function StatusPill({ status }: { status: "Done" | "In progress" | "Next" }) {
  const tone =
    status === "Done"
      ? "bg-emerald-500/15 text-emerald-300"
      : status === "In progress"
        ? "bg-amber-500/15 text-amber-200"
        : "bg-white/10 text-mute";
  return (
    <span className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${tone}`}>
      {status}
    </span>
  );
}
