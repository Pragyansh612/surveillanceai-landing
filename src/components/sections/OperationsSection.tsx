import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { MORE_ENVIRONMENTS, OPERATIONS } from "@/lib/data";
import styles from "./OperationsSection.module.css";

export function OperationsSection() {
  return (
    <section className={styles.section}>
      <div className="wrap">
        <Reveal className={styles.intro}>
          <div>
            <div className="kicker" style={{ marginBottom: 24 }}>
              06 — ONE SYSTEM
            </div>
            <h2 className={styles.h2}>One system, many operations.</h2>
          </div>
          <p className={styles.desc}>
            The same detection, rules and incident model, deployed across every kind of
            site at once. What changes is the question you ask it.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {OPERATIONS.map((op, i) => (
            <Reveal key={op.key} delay={(i % 2) * 90} className={styles.card}>
              <div className={styles.preview}>
                <div className={styles.previewTop}>
                  <span>{op.cam}</span>
                  <span className={styles.previewLive}>● LIVE</span>
                </div>
                <div className={styles.previewBox} style={{ left: "34%" }}>
                  <div className={styles.previewBoxLabel}>{op.box}</div>
                </div>
                <div className={styles.previewCaption}>
                  <div className={styles.previewBadge}>{op.badge}</div>
                  <div className={styles.previewHeadline}>{op.headline}</div>
                </div>
                <div className={styles.previewStamp}>{op.stamp}</div>
              </div>
              <div className={styles.info}>
                <div>
                  <div className={styles.infoKicker}>{op.kicker}</div>
                  <div className={styles.infoBody}>{op.body}</div>
                </div>
                <div className={styles.rows}>
                  {op.rows.map((r) => (
                    <div key={r.k} className={styles.row}>
                      <span className={styles.rowK}>{r.k}</span>
                      <span className={styles.rowV} style={{ color: r.hot ? "var(--orange)" : "var(--ink)" }}>
                        {r.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.more}>
          <div className={styles.moreLabel}>THE SAME ENGINE ALSO GENERALIZES TO</div>
          <div className={styles.moreTags}>
            {MORE_ENVIRONMENTS.map((e) => (
              <span key={e} className={styles.moreTag}>
                {e}
              </span>
            ))}
          </div>
          <Link href="/solutions" className={styles.moreLink}>
            See every environment on the Solutions page →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
