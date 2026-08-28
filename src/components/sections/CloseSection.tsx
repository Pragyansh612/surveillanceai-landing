"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CameraFeed } from "@/components/ui/CameraFeed";
import { Reveal } from "@/components/ui/Reveal";
import { useReveal } from "@/hooks/useReveal";
import { CLOSE_STEPS } from "@/lib/data";
import styles from "./CloseSection.module.css";

export function CloseSection() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % CLOSE_STEPS.length);
    }, 2200);
    return () => clearInterval(id);
  }, [inView]);

  const current = CLOSE_STEPS[step];

  return (
    <section id="close" className={styles.section}>
      <div className="wrap">
        <Reveal>
          <h2 className={styles.h2}>
            Stop reviewing yesterday. <span className={styles.h2Sub}>Start responding to today.</span>
          </h2>
          <div className={styles.ctas}>
            <Link href="#see" className={styles.ctaPrimary}>
              See it in action →
            </Link>
            <Link href="#deploy" className={styles.ctaSecondary}>
              Start with 4 cameras
            </Link>
            <span className={styles.fineprint}>
              Self-hosted · Existing cameras · No mandatory cloud subscription
            </span>
          </div>
        </Reveal>
      </div>

      <Reveal delay={100} className={styles.overviewOuter}>
        <div className={styles.overviewCard} ref={ref}>
          <div className={styles.overviewTop}>
            <span>SITE 01 · 8 CAMERAS · LOCAL INFERENCE</span>
            <span className={styles.overviewPhase}>{current.phase}</span>
          </div>
          <CameraFeed className={styles.overviewStage} label="OPERATIONS OVERVIEW" scanning>
            {current.boxAOn && (
              <div
                className={styles.overviewBoxA}
                style={{
                  borderColor: current.hot ? "var(--orange)" : "var(--border-light)",
                  animation: current.hot
                    ? "fadeInUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) both, ringGlow 1.4s ease-out infinite"
                    : "fadeInUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) both",
                }}
              />
            )}
            {current.boxBOn && <div className={styles.overviewBoxB} />}
            <div className={styles.overviewBadges}>
              <span key={current.badge} className={`${styles.badge} ${current.hot ? styles.badgeOrange : styles.badgeDark}`}>
                {current.badge}
              </span>
            </div>
          </CameraFeed>
        </div>
      </Reveal>
    </section>
  );
}
