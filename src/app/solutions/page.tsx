import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { SolutionsPreview } from "@/components/sections/SolutionsPreview";
import { ContentSection } from "@/components/ui/ContentSection";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { GENERALIZES_TO, INDUSTRIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Solutions — SurveillanceAI",
  description:
    "One detection, rule and incident engine, deployed across residential, education, industrial, hospitality, retail, corporate and perimeter sites.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        kicker="SOLUTIONS"
        title="One system, every kind of site."
        lede="The same detection, rules and incident model, deployed across every environment at once. What changes is the question you ask it."
      />

      <SolutionsPreview />

      <ContentSection
        kicker="INDUSTRIES"
        title="Pick your environment."
        lede="Each profile below is a starting point, not a limit — every rule, zone and threshold is editable once it's applied."
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {INDUSTRIES.map((industry) => (
            <IndustryCard key={industry.key} industry={industry} />
          ))}
        </div>
      </ContentSection>

      <ContentSection
        kicker="AND BEYOND"
        title="The engine also generalizes to..."
        lede="Zones, schedules, headcounts, action detection and tripwires are general-purpose building blocks — these are natural extensions of the same rule engine, configured the same way."
        dark
      >
        <FeatureGrid items={GENERALIZES_TO} dark />
      </ContentSection>

      <CtaBand title="Not sure which profile fits?" titleSub="Start from any template and edit it." />
    </>
  );
}
