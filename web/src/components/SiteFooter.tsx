import Link from "next/link";
import { project } from "@/data/project";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-sm tracking-wide text-ink">{project.acronym}</p>
          <p className="mt-1 max-w-md text-xs text-mute">
            {project.shortTitle} · B.Tech Minor Project · {project.institute}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-mute">
          <Link href="/inference" className="hover:text-cyan">
            Inference
          </Link>
          <Link href="/map" className="hover:text-cyan">
            GIS Map
          </Link>
          <Link href="/results" className="hover:text-cyan">
            Results
          </Link>
          <Link href="/about" className="hover:text-cyan">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
