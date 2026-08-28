"use client";

import { useEffect, useState } from "react";
import { LiveDot } from "@/components/ui/LiveDot";
import { Reveal } from "@/components/ui/Reveal";
import { SECURITY_PREVIEW_STEPS } from "@/lib/data";
import styles from "./SecurityPreview.module.css";

const TOTAL = SECURITY_PREVIEW_STEPS.length;
const HOLD_TICKS = 3;

export function SecurityPreview() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => (t + 1) % (TOTAL + HOLD_TICKS));
    }, 750);
    return () => clearInterval(id);
  }, []);

  const doneCount = Math.min(tick, TOTAL);
  const ready = tick >= TOTAL;

  return (
    <div className={styles.outer}>
      <Reveal className={styles.panel}>
        <div className={styles.top}>
          <LiveDot label="SELF-ASSESSMENT · RUNNING" />
          <span className={`${styles.readyTag} ${ready ? styles.readyTagOn : ""}`}>
            {ready ? "READY" : "CHECKING…"}
          </span>
        </div>
        <div className={styles.checks}>
          {SECURITY_PREVIEW_STEPS.map((s, i) => {
            const done = i < doneCount;
            const active = i === doneCount && !ready;
            return (
              <div key={s.label} className={styles.row}>
                <span
                  className={`${styles.mark} ${done ? styles.markDone : ""} ${active ? styles.markActive : ""}`}
                />
                <span className={`${styles.label} ${done ? styles.labelDone : ""}`}>{s.label}</span>
                <span className={styles.detail}>{done ? s.detail : active ? "verifying…" : "queued"}</span>
              </div>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
