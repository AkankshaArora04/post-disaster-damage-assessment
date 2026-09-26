"use client";

import Image from "next/image";
import { useState } from "react";
import { samples, type SamplePair } from "@/data/samples";
import { ProbabilityBars } from "./ProbabilityBars";
import { ClassBadge } from "./ClassBadge";
import { CLASS_COLORS } from "@/data/classes";

export function InferenceStudio() {
  const [activeId, setActiveId] = useState(samples[0].id);
  const sample = samples.find((s) => s.id === activeId) ?? samples[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="surface h-fit rounded-xl p-3">
        <p className="mb-2 px-2 text-[11px] uppercase tracking-[0.18em] text-mute">
          Curated pairs
        </p>
        <ul className="space-y-1">
          {samples.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setActiveId(s.id)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm transition ${
                  s.id === activeId
                    ? "bg-cyan/15 text-ink"
                    : "text-mute hover:bg-white/5 hover:text-ink"
                }`}
              >
                <span>{s.label}</span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: CLASS_COLORS[s.predicted] }}
                />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 px-2 text-[11px] text-mute">Demo inference · precomputed</p>
      </aside>

      <div className="space-y-6 animate-rise" key={sample.id}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl text-ink">{sample.label}</h2>
            <p className="mt-1 text-sm text-mute">{sample.locationHint}</p>
          </div>
          <ClassBadge cls={sample.predicted} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Tile label="PRE" src={sample.preSrc} alt={`${sample.label} pre-event`} />
          <Tile label="POST" src={sample.postSrc} alt={`${sample.label} post-event`} />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="surface rounded-xl p-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-mute">Prediction</p>
            <p className="mt-2 font-display text-3xl text-ink">{sample.predicted}</p>
            <p className="mt-2 text-sm text-mute">
              Confidence{" "}
              <span className="tabular-nums text-cyan">{sample.confidence.toFixed(1)}%</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mute">{sample.analysis}</p>
          </div>
          <div className="surface rounded-xl p-5">
            <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-mute">
              Class probabilities
            </p>
            <ProbabilityBars
              probabilities={sample.probabilities}
              highlight={sample.predicted}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Tile({ label, src, alt }: { label: string; src: string; alt: string }) {
  return (
    <figure className="surface overflow-hidden rounded-xl">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
        <figcaption className="text-xs font-medium tracking-[0.2em] text-cyan">{label}</figcaption>
      </div>
      <div className="relative aspect-square bg-deep">
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width:768px) 100vw, 40vw" />
      </div>
    </figure>
  );
}

export type { SamplePair };
