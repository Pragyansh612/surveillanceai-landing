"use client";

import { useEffect, useState } from "react";
import { CameraFeed } from "@/components/ui/CameraFeed";
import { LiveDot } from "@/components/ui/LiveDot";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCT_PREVIEW_STEPS } from "@/lib/data";
import styles from "./ProductPreview.module.css";

export function ProductPreview() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % PRODUCT_PREVIEW_STEPS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const current = PRODUCT_PREVIEW_STEPS[step];

  return (
    <div className={styles.outer}>
      <Reveal className={styles.panel}>
        <CameraFeed className={styles.stage} label={null} scanning>
          <div className={styles.stageTop}>
            <LiveDot label="ONE ENGINE" />
            <span>SITE 01 · CAM-04</span>
          </div>
          <div className={styles.tagRow}>
            {PRODUCT_PREVIEW_STEPS.map((s, i) => (
              <span
                key={s.tag}
                className={`${styles.tag} ${i === step ? styles.tagActive : ""}`}
              >
                {s.tag}
              </span>
            ))}
          </div>
        </CameraFeed>
        <div className={styles.readout}>
          <span className={styles.readoutDot} style={{ background: current.hot ? "var(--orange)" : "var(--muted-dark-1)" }} />
          <span key={step} className={styles.readoutLine}>
            {current.line}
          </span>
        </div>
      </Reveal>
    </div>
  );
}
