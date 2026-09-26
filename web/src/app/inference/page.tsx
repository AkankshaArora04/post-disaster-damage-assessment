import type { Metadata } from "next";
import { PageHeader, SectionShell } from "@/components/PageHeader";
import { InferenceStudio } from "@/components/InferenceStudio";

export const metadata: Metadata = { title: "Inference" };

export default function InferencePage() {
  return (
    <SectionShell>
      <PageHeader
        eyebrow="Demo inference"
        title="Interactive assessment"
        subtitle="Select a curated pre/post pair to review predicted damage class, confidence, and probability mass."
      />
      <InferenceStudio />
    </SectionShell>
  );
}
