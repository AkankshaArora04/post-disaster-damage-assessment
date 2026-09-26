import type { Metadata } from "next";
import { PageHeader, SectionShell } from "@/components/PageHeader";
import { project } from "@/data/project";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <SectionShell>
      <PageHeader
        eyebrow="Project"
        title="About"
        subtitle="B.Tech minor project framing for faculty review."
      />

      <div className="surface max-w-3xl rounded-xl p-6 sm:p-8">
        <h2 className="font-display text-2xl text-ink">{project.shortTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-mute">{project.title}</p>

        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.18em] text-mute">Team</dt>
            <dd className="mt-2 text-ink">{project.team.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.18em] text-mute">Guide</dt>
            <dd className="mt-2 text-ink">{project.guide}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.18em] text-mute">Department</dt>
            <dd className="mt-2 text-ink">{project.department}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.18em] text-mute">Institute</dt>
            <dd className="mt-2 text-ink">{project.institute}</dd>
          </div>
        </dl>

        <div className="mt-8 border-t border-white/10 pt-6 text-sm leading-relaxed text-mute">
          <p>
            This site is an interactive research prototype: curated multi-temporal
            samples, Siamese model narrative, evaluation figures, and a GIS overlay
            for mentor walkthrough. Inference on this demo uses precomputed
            predictions (demo mode).
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
