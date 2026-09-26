import type { Metadata } from "next";
import { PageHeader, SectionShell } from "@/components/PageHeader";
import { DamageMap } from "@/components/DamageMap";
import { project } from "@/data/project";

export const metadata: Metadata = { title: "GIS Map" };

export default function MapPage() {
  return (
    <SectionShell>
      <PageHeader
        eyebrow="Spatial view"
        title="GIS damage map"
        subtitle={`${project.mapLabel}. Colored markers show demo-inferred damage classes for sample buildings.`}
      />
      <DamageMap />
    </SectionShell>
  );
}
