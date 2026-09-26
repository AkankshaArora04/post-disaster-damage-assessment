"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Overview" },
  { href: "/dataset", label: "Dataset" },
  { href: "/model", label: "Model" },
  { href: "/inference", label: "Inference" },
  { href: "/map", label: "GIS Map" },
  { href: "/results", label: "Results" },
  { href: "/about", label: "About" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060d16]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <Image src="/brand/logo.svg" alt="PDDA" width={148} height={34} priority />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-md px-2.5 py-1.5 text-sm tracking-wide transition ${
                  active
                    ? "bg-cyan/15 text-cyan"
                    : "text-mute hover:text-ink hover:bg-white/5"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/inference"
            className="hidden sm:inline-flex rounded-md bg-cyan px-3 py-1.5 text-sm font-medium text-deep transition hover:bg-cyan-soft"
          >
            Run demo
          </Link>
          <button
            type="button"
            aria-label="Menu"
            className="lg:hidden rounded-md border border-white/15 px-2.5 py-1.5 text-sm text-ink"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2 text-sm ${
                  pathname === l.href ? "bg-cyan/15 text-cyan" : "text-mute"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
