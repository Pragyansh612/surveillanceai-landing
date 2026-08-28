"use client";

import { useEffect, useState } from "react";
import { CameraFeed } from "@/components/ui/CameraFeed";
import { Reveal } from "@/components/ui/Reveal";
import { useCountUp } from "@/hooks/useCountUp";
import { useReveal } from "@/hooks/useReveal";
import { FEEDS, SEE_RULE_SCENES, SEE_STATS } from "@/lib/data";
import styles from "./SeeSection.module.css";

function Stat({ v, k }: { v: string; k: string }) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const display = useCountUp(v, inView);
  return (
    <div className={styles.stat} ref={ref}>
      <div className={styles.statV}>{display}</div>
      <div className={styles.statK}>{k}</div>
    </div>
  );
}

export function SeeSection() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const [scene, setScene] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setScene((s) => (s + 1) % SEE_RULE_SCENES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [inView]);

  const ruleSet = new Set(SEE_RULE_SCENES[scene]);

  return (
    <section id="see" className={styles.section}>
      <Reveal className={styles.intro}>
        <div>
          <div className="kickerDark" style={{ marginBottom: 24 }}>
            02 — SEE
          </div>
          <h2 className={styles.h2}>Every feed, understood at once.</h2>
        </div>
        <p className={styles.desc}>
          People, vehicles and behaviours are detected and tracked per camera. Zones carry
          meaning. The operations view is the same engine your rules run on.
        </p>
      </Reveal>

      <div className={styles.panelOuter} ref={ref}>
        <div className={styles.panel}>
          <div className={styles.panelTop}>
            <div className={styles.panelTopLeft}>
              <span style={{ color: "var(--text-dark-1)" }}>OPERATIONS · SITE 01</span>
              <span>8 CAMERAS ONLINE</span>
              <span>14 TRACKS ACTIVE</span>
            </div>
            <div className={styles.panelTopRight}>
              <span style={{ color: "var(--orange)" }}>2 RULES TRIGGERED</span>
              <span>LOCAL INFERENCE · GPU 0</span>
            </div>
          </div>

          <div className={styles.grid}>
            {FEEDS.map((f, i) => {
              const isRule = inView && ruleSet.has(i);
              const color = isRule ? "var(--orange)" : "var(--border-light)";
              const dotColor = isRule ? "var(--orange)" : "var(--muted-dark-1)";
              const state = isRule ? "RULE" : "OK";
              return (
                <Reveal key={f.id} delay={(i % 4) * 70}>
                  <CameraFeed className={styles.tile} label={null} scanning scanDelay={(i * 425) % 3400}>
                    <div className={styles.tileTop}>
                      <span>{f.id}</span>
                      <span style={{ color: dotColor }}>● {state}</span>
                    </div>
                    <div
                      className={styles.tileBox}
                      style={{ left: f.bx, top: f.by, width: f.bw, height: f.bh, border: `1.5px solid ${color}` }}
                    >
                      <div
                        className={`${styles.tileBoxLabel} ${isRule ? styles.tileBoxLabelHot : ""}`}
                        style={{ background: color }}
                      >
                        {isRule ? f.label : f.label.split(" · ")[0]}
                      </div>
                    </div>
                    {f.zone && <div className={styles.tileZone} />}
                    <div className={styles.tileName}>{f.name}</div>
                  </CameraFeed>
                </Reveal>
              );
            })}
          </div>

          <div className={styles.statsRow}>
            {SEE_STATS.map((s) => (
              <Stat key={s.k} v={s.v} k={s.k} />
            ))}
          </div>
        </div>
      </div>
      <div className={styles.spacer} />
    </section>
  );
}
