"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { HOW_STEPS } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./Timeline.module.css";

export function Timeline() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % HOW_STEPS.length);
    }, 2000);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <div className={styles.list} ref={ref}>
      {HOW_STEPS.map((s, i) => {
        const isActive = inView && i === active;
        const isDone = inView && i < active;
        return (
          <Reveal key={s.n} delay={i * 40} className={styles.step}>
            <div className={styles.marker}>
              <div
                className={`${styles.dot} ${isActive ? styles.dotActive : ""} ${isDone ? styles.dotDone : ""}`}
              >
                {s.n}
              </div>
              {i < HOW_STEPS.length - 1 && (
                <div className={styles.line}>
                  <div className={styles.lineFill} style={{ height: isDone ? "100%" : "0%" }} />
                </div>
              )}
            </div>
            <div className={`${styles.body} ${isActive ? styles.bodyActive : ""}`}>
              <div className={styles.title}>{s.title}</div>
              <div className={styles.desc}>{s.desc}</div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
