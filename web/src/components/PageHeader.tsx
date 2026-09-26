import { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 animate-rise">
      {eyebrow && (
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-cyan">
          {eyebrow}
        </p>
      )}
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute">{subtitle}</p>
      )}
    </div>
  );
}

export function SectionShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative grid-atmosphere min-h-[calc(100vh-8rem)]">
      <div className="noise-overlay absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">{children}</div>
    </main>
  );
}
