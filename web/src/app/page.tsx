import Image from "next/image";
import Link from "next/link";
import { project } from "@/data/project";

export default function HomePage() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-deep">
      {/* Full-bleed hero plane */}
      <div className="absolute inset-0">
        <Image
          src="/samples/sample-07-pre.png"
          alt=""
          fill
          priority
          className="object-cover scale-105 animate-fade"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-veil" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-deep/40" />
        <div className="scanline absolute inset-0" aria-hidden />
        <div className="noise-overlay absolute inset-0" aria-hidden />
      </div>

      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 sm:pb-20">
        <div className="max-w-3xl animate-rise">
          <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-cyan">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan" />
            {project.acronym} · Research prototype
          </p>
          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-ink sm:text-6xl md:text-7xl">
            {project.shortTitle}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Multi-temporal satellite pairs in → Siamese damage class out. Built for
            post-event triage and spatial decision support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/inference"
              className="rounded-md bg-cyan px-5 py-2.5 text-sm font-semibold text-deep transition hover:bg-cyan-soft"
            >
              Open inference
            </Link>
            <Link
              href="/map"
              className="rounded-md border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-ink backdrop-blur transition hover:border-cyan/40 hover:bg-cyan/10"
            >
              View GIS map
            </Link>
          </div>
        </div>

        <div className="mt-14 animate-rise-delay grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
          <Meta label="Team" value={project.team.join(" · ")} />
          <Meta label="Guide" value={project.guide} />
          <Meta label="Institute" value={project.institute} />
        </div>
      </section>
    </main>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-mute">{label}</p>
      <p className="mt-1 text-sm text-ink">{value}</p>
    </div>
  );
}
