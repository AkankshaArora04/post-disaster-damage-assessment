"use client";

import { useMemo } from "react";
import Map, { Marker, NavigationControl, Popup } from "react-map-gl/maplibre";
import { useState } from "react";
import { samples } from "@/data/samples";
import { CLASS_COLORS, DAMAGE_CLASSES, type DamageClass } from "@/data/classes";
import { project } from "@/data/project";
import "maplibre-gl/dist/maplibre-gl.css";

export function DamageMap() {
  const [active, setActive] = useState<string | null>(null);
  const selected = samples.find((s) => s.id === active);

  const stats = useMemo(() => {
    const counts = Object.fromEntries(DAMAGE_CLASSES.map((c) => [c, 0])) as Record<
      DamageClass,
      number
    >;
    for (const s of samples) counts[s.predicted] += 1;
    return counts;
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="surface relative h-[480px] overflow-hidden rounded-xl sm:h-[560px]">
        <Map
          initialViewState={{
            latitude: project.mapCenter.lat,
            longitude: project.mapCenter.lon,
            zoom: 13.2,
          }}
          mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
          style={{ width: "100%", height: "100%" }}
        >
          <NavigationControl position="top-right" />
          {samples.map((s) => (
            <Marker
              key={s.id}
              latitude={s.lat}
              longitude={s.lon}
              anchor="bottom"
              onClick={(e) => {
                e.originalEvent.stopPropagation();
                setActive(s.id);
              }}
            >
              <button
                type="button"
                aria-label={s.label}
                className="group relative"
                style={{ color: CLASS_COLORS[s.predicted] }}
              >
                <span
                  className="block h-3.5 w-3.5 rounded-full border-2 border-white/80 shadow-lg"
                  style={{ backgroundColor: CLASS_COLORS[s.predicted] }}
                />
                <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-navy-elevated px-1.5 py-0.5 text-[10px] text-ink opacity-0 transition group-hover:opacity-100">
                  {s.label}
                </span>
              </button>
            </Marker>
          ))}
          {selected && (
            <Popup
              latitude={selected.lat}
              longitude={selected.lon}
              anchor="top"
              onClose={() => setActive(null)}
              closeOnClick={false}
            >
              <div className="text-sm">
                <p className="font-medium text-ink">{selected.label}</p>
                <p className="text-mute">{selected.predicted}</p>
                <p className="mt-1 tabular-nums text-cyan">{selected.confidence.toFixed(1)}% conf.</p>
              </div>
            </Popup>
          )}
        </Map>
      </div>

      <aside className="space-y-4">
        <div className="surface rounded-xl p-5">
          <h3 className="font-display text-sm tracking-wide text-ink">Legend</h3>
          <ul className="mt-3 space-y-2">
            {DAMAGE_CLASSES.map((c) => (
              <li key={c} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-mute">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: CLASS_COLORS[c] }}
                  />
                  {c}
                </span>
                <span className="tabular-nums text-ink">{stats[c]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="surface rounded-xl p-5">
          <h3 className="font-display text-sm tracking-wide text-ink">Region snapshot</h3>
          <p className="mt-2 text-xs leading-relaxed text-mute">{project.mapLabel}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">Markers</dt>
              <dd className="tabular-nums text-ink">{samples.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">Severe (Major+Dest)</dt>
              <dd className="tabular-nums text-ink">
                {stats["Major Damage"] + stats.Destroyed}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">Intact (No Damage)</dt>
              <dd className="tabular-nums text-ink">{stats["No Damage"]}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
