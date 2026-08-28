import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductPreview } from "@/components/sections/ProductPreview";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { HashBlock } from "@/components/ui/HashBlock";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContentSection } from "@/components/ui/ContentSection";
import { RuleTypeTable } from "@/components/ui/RuleTypeTable";
import { ScreenIndex } from "@/components/ui/ScreenIndex";
import {
  ALERT_FEATURES,
  ASSISTANT_FEATURES,
  ATTENDANCE_FEATURES,
  DETECTION_FEATURES,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Product — SurveillanceAI",
  description:
    "Detection and recognition, the zone and rule engine, alerts and incidents, attendance, and the local AI assistant — the full SurveillanceAI feature set.",
};

export default function ProductPage() {
  return (
    <>
      <PageHeader
        kicker="PRODUCT"
        title="Every screen your team needs, none you have to build."
        lede="One platform covers detection, rules, alerts, attendance, search and administration — running on infrastructure you already own."
      />

      <ProductPreview />

      <ContentSection
        id="detection"
        kicker="01 — DETECTION & RECOGNITION"
        title="See everything, tag everything."
        lede="Object detection, person tracking, action recognition, ANPR and optional face recognition — running continuously on every stream you connect."
      >
        <FeatureGrid items={DETECTION_FEATURES} />
      </ContentSection>

      <ContentSection
        id="rules"
        kicker="02 — ZONES & RULE ENGINE"
        title="Fourteen rule types. One engine."
        lede="Combine zones, schedules and thresholds into almost any monitoring policy — from a fight anywhere in frame to a missed cleaning task — without writing code."
      >
        <RuleTypeTable />
      </ContentSection>

      <ContentSection
        id="alerts"
        kicker="03 — ALERTS, INCIDENTS & EVIDENCE"
        title="A detection nobody acts on is noise."
        lede="Every triggered rule becomes a severity-coded alert, an incident with an owner, and — when it matters — a hashed evidence package that holds up later."
        dark
      >
        <FeatureGrid items={ALERT_FEATURES} dark />
        <div style={{ marginTop: 32 }}>
          <HashBlock
            label="EVIDENCE EXPORT · SHA-256 INTEGRITY HASH"
            value="9f2c4b7e10a83d55c6e1fb02d7a94c38e5b0716d2f8ac41930bd6e8c7a52f1d4"
          />
        </div>
      </ContentSection>

      <ContentSection
        id="attendance"
        kicker="04 — ATTENDANCE & PRESENCE"
        title="From a classroom to a legislative hall."
        lede="The same seat-grid engine that takes a classroom roll call scales to formal, large-seating attendance — with per-member speaking time and seat-compliance tracking."
      >
        <FeatureGrid items={ATTENDANCE_FEATURES} />
      </ContentSection>

      <ContentSection
        id="assistant"
        kicker="05 — AI ASSISTANT & PREDICTIVE INTELLIGENCE"
        title="A local assistant that explains, drafts and predicts."
        lede="Runs on a locally-hosted model — explain an alert, draft a rule from a sentence, summarise a shift, or let Discover suggest zones and rules from what it's already seen."
        dark
      >
        <FeatureGrid items={ASSISTANT_FEATURES} dark />
      </ContentSection>

      <ContentSection
        id="screens"
        kicker="06 — EVERY SCREEN"
        title="The full operator console."
        lede="Purpose-built screens for every workflow, from the live dashboard to the compliance panel — all included, none gated behind a separate module."
        dark
      >
        <ScreenIndex />
      </ContentSection>

      <CtaBand title="See the whole system," titleSub="not a feature slide." />
    </>
  );
}
