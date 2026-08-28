import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { FlowPreview } from "@/components/sections/FlowPreview";
import { ContentSection } from "@/components/ui/ContentSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Timeline } from "@/components/ui/Timeline";
import { MATURITY_NOTE, TIER } from "@/lib/data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "How it works — SurveillanceAI",
  description:
    "Connect your cameras, let the AI watch continuously, run zones and rules in the background, alert instantly, and log everything for later — the non-technical walkthrough.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        kicker="HOW IT WORKS"
        title="Camera to closed incident, in seven steps."
        lede="No AI/ML background required to follow it — this is the same flow whether you're watching a warehouse floor or a legislative hall."
      />

      <FlowPreview />

      <ContentSection
        id="flow"
        kicker="THE FLOW"
        title="What happens between a frame and a resolved incident."
        dark
      >
        <Timeline />
      </ContentSection>

      <ContentSection
        id="deploy"
        kicker="DEPLOYMENT"
        title="No new camera infrastructure required."
        lede="Point SurveillanceAI at the streams you already have. It runs on a laptop for a pilot and a small server for a site."
      >
        <div className={styles.wrap}>
          <Reveal className={styles.tierCard}>
            <div className="kicker" style={{ marginBottom: 20 }}>
              FREE TIER — NO LICENCE FILE
            </div>
            <div className={styles.tierList}>
              {TIER.map((t) => (
                <div key={t.k} className={styles.tierRow}>
                  <span className={styles.tierK}>{t.k}</span>
                  <span className={styles.tierV}>{t.v}</span>
                </div>
              ))}
            </div>
            <div className={styles.tierFooter}>
              <Link href="/#deploy" className={styles.tierLink}>
                See the full deployment walkthrough →
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80} className={styles.maturity}>
            MATURITY — {MATURITY_NOTE}
          </Reveal>
        </div>
      </ContentSection>

      <CtaBand title="Ready to point it at a camera?" titleSub="Start with what you already have." />
    </>
  );
}
