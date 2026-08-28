"use client";

import { useEffect, useState } from "react";
import { LiveDot } from "./LiveDot";
import { Reveal } from "./Reveal";
import { AUDIT_LOG_LINES } from "@/lib/data";
import styles from "./AuditFeed.module.css";

const VISIBLE = 5;
const START_CLOCK = 11 * 3600 + 42 * 60 + 7; // 11:42:07

function formatClock(totalSeconds: number) {
  const s = totalSeconds % 86400;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return [h, m, sec].map((n) => String(n).padStart(2, "0")).join(":");
}

export function AuditFeed() {
  const [head, setHead] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setHead((h) => h + 1);
    }, 1900);
    return () => clearInterval(id);
  }, []);

  const rows = Array.from({ length: VISIBLE }, (_, i) => {
    const idx = head + i;
    return {
      idx,
      clock: formatClock(START_CLOCK + idx * 47),
      ...AUDIT_LOG_LINES[idx % AUDIT_LOG_LINES.length],
    };
  });

  return (
    <Reveal className={styles.panel}>
      <div className={styles.top}>
        <LiveDot label="AUDIT LOG · STREAMING" />
        <span>7-YEAR RETENTION · READS LOGGED TOO</span>
      </div>
      <div className={styles.rows}>
        {rows.map((r) => (
          <div key={r.idx} className={styles.row}>
            <span className={styles.clock}>{r.clock}</span>
            <span className={styles.actor}>{r.actor}</span>
            <span className={r.hot ? styles.actionHot : styles.action}>{r.action}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
