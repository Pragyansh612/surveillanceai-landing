import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { SecurityPreview } from "@/components/sections/SecurityPreview";
import { AuditFeed } from "@/components/ui/AuditFeed";
import { ContentSection } from "@/components/ui/ContentSection";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { HashBlock } from "@/components/ui/HashBlock";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  ACCESS_CONTROLS,
  AUDIT_CONTROLS,
  ENCRYPTION_CONTROLS,
  RETENTION_CONTROLS,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Security & Compliance — SurveillanceAI",
  description:
    "Role-based access, MFA, encryption at rest, a persisted audit trail and a SOC2 self-assessment dashboard — all self-hosted, all on infrastructure you control.",
};

export default function SecurityPage() {
  return (
    <>
      <PageHeader
        kicker="SECURITY & COMPLIANCE"
        title="Built for deployments that get audited."
        lede="Role-based access, encryption at rest, a persisted audit trail and a self-assessment dashboard — for sites with regulatory, audit or biometric-data-handling requirements."
      />

      <SecurityPreview />

      <ContentSection
        id="access"
        kicker="01 — ACCESS CONTROL"
        title="Three roles. Sensitive actions, gated."
        lede="Admin, operator and auditor — deleting biometric data, manual overrides, threshold changes and retention purges stay admin-only."
      >
        <FeatureGrid items={ACCESS_CONTROLS} />
      </ContentSection>

      <ContentSection
        id="encryption"
        kicker="02 — ENCRYPTION AT REST"
        title="Biometric data doesn't sit in plaintext."
        lede="AES-256-GCM for enrolled face embeddings and MFA secrets when a key is configured — a zero-downtime change, not a migration."
        dark
      >
        <FeatureGrid items={ENCRYPTION_CONTROLS} dark />
      </ContentSection>

      <ContentSection
        id="audit"
        kicker="03 — AUDIT & EVIDENCE"
        title="Who did what, to what, from where."
        lede="A persisted, queryable log of every API write — reading or exporting it is itself logged, because access has to be traceable too, not just modification."
      >
        <FeatureGrid items={AUDIT_CONTROLS} />
        <AuditFeed />
        <div style={{ marginTop: 16, maxWidth: 640 }}>
          <HashBlock
            label="EVIDENCE EXPORT · SHA-256 INTEGRITY HASH"
            value="4a1e7c92f0b6d834a5c1e9027bf4d6a83c0e51f7b294d6a1c8e0f3b5a72d914"
          />
        </div>
      </ContentSection>

      <ContentSection
        id="compliance"
        kicker="04 — RETENTION & COMPLIANCE"
        title="A self-assessment, not a certification."
        lede="A live dashboard reports encryption status, retention windows, RBAC enforcement and consent coverage — and it only ever reports ready once every control is actually verified."
        dark
      >
        <FeatureGrid items={RETENTION_CONTROLS} dark />
      </ContentSection>

      <CtaBand title="Read the deployment model" titleSub="everything stays on your network." />
    </>
  );
}
