import { DEPLOY_STEPS, TIER } from "@/lib/data";
import styles from "./DeploySection.module.css";

export function DeploySection() {
  return (
    <section id="deploy" className={styles.section}>
      <div className="wrap">
        <div className="kicker" style={{ marginBottom: 40 }}>
          08 — DEPLOY
        </div>
        <div className={styles.grid}>
          <div>
            <h2 className={styles.h2}>No new camera infrastructure required.</h2>
            <p className={styles.lede}>
              Point SurveillanceAI at the streams you already have. It runs on a laptop for
              a pilot and on a small server for a site.
            </p>
            <div className={styles.steps}>
              {DEPLOY_STEPS.map((d) => (
                <div key={d.n} className={styles.step}>
                  <span className={styles.stepN}>{d.n}</span>
                  <div>
                    <div className={styles.stepTitle}>{d.title}</div>
                    <div className={styles.stepSub}>{d.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.cardLabel}>FREE TIER — NO LICENCE FILE</div>
            <div className={styles.tierList}>
              {TIER.map((t) => (
                <div key={t.k} className={styles.tierRow}>
                  <span className={styles.tierK}>{t.k}</span>
                  <span className={styles.tierV}>{t.v}</span>
                </div>
              ))}
            </div>
            <div className={styles.cardFooter}>Start with one camera. Scale when you&rsquo;re ready.</div>
            <div className={styles.maturity}>MATURITY — BUILT FOR FOCUSED, SINGLE-SITE DEPLOYMENTS TODAY.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
