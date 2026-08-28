"use client";

import { useEffect, useState } from "react";
import { CameraFeed } from "@/components/ui/CameraFeed";
import { LiveDot } from "@/components/ui/LiveDot";
import { Reveal } from "@/components/ui/Reveal";
import { INDUSTRIES } from "@/lib/data";
import styles from "./SolutionsPreview.module.css";

const TILES = 4;
const SPACING = Math.max(1, Math.floor(INDUSTRIES.length / TILES));

export function SolutionsPreview() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={styles.outer}>
      <Reveal className={styles.panel}>
        <div className={styles.top}>
          <LiveDot label="ONE ENGINE · EVERY ENVIRONMENT" />
          <span>{INDUSTRIES.length} DEPLOYMENT PROFILES</span>
        </div>
        <div className={styles.grid}>
          {Array.from({ length: TILES }, (_, slot) => {
            const industry = INDUSTRIES[(tick + slot * SPACING) % INDUSTRIES.length];
            return (
              <CameraFeed key={slot} className={styles.tile} label={null} scanning scanDelay={slot * 850}>
                <div key={industry.key} className={styles.tileBody}>
                  <span className={styles.tileIcon}>{industry.icon}</span>
                  <span className={styles.tileTitle}>{industry.title.split(",")[0].split("&")[0].trim()}</span>
                </div>
              </CameraFeed>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
