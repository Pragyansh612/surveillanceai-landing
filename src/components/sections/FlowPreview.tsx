"use client";

import { useEffect, useState } from "react";
import { LiveDot } from "@/components/ui/LiveDot";
import { Reveal } from "@/components/ui/Reveal";
import { FLOW_STEPS } from "@/lib/data";
import styles from "./FlowPreview.module.css";

export function FlowPreview() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % FLOW_STEPS.length);
    }, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={styles.outer}>
      <Reveal className={styles.panel}>
        <div className={styles.top}>
          <LiveDot label="CAMERA TO CLOSED INCIDENT" />
          <span>ONE CONTINUOUS PIPELINE</span>
        </div>
        <div className={styles.row}>
          {FLOW_STEPS.map((s, i) => {
            const done = i < active;
            const isActive = i === active;
            return (
              <div key={s.n} className={styles.step}>
                <div className={styles.nodeWrap}>
                  <span
                    className={`${styles.node} ${done ? styles.nodeDone : ""} ${isActive ? styles.nodeActive : ""}`}
                  >
                    {s.n}
                  </span>
                  {i < FLOW_STEPS.length - 1 && (
                    <div className={styles.connector}>
                      <div className={styles.connectorFill} style={{ width: done ? "100%" : "0%" }} />
                    </div>
                  )}
                </div>
                <span className={`${styles.label} ${isActive ? styles.labelActive : ""}`}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
