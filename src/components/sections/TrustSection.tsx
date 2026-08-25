import { ARCH, CONTROLS } from "@/lib/data";
import styles from "./TrustSection.module.css";

export function TrustSection() {
  return (
    <section id="trust" className={styles.section}>
      <div className="wrap">
        <div className="kicker" style={{ marginBottom: 44 }}>
          05 — TRUST
        </div>
        <h2 className={styles.h2}>Your cameras stay where your cameras are.</h2>

        <div className={styles.archGrid}>
          {ARCH.map((a) => (
            <div key={a.step} className={styles.archCell}>
              <div className={styles.archStep}>{a.step}</div>
              <div className={styles.archTitle}>{a.title}</div>
              <div className={styles.archDesc}>{a.desc}</div>
              <div className={styles.tags}>
                {a.tags.map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <div>
            <div className={styles.bottomTitle}>Nothing leaves the building by default.</div>
            <p className={styles.bottomDesc}>
              Inference runs locally. Outbound connections are opt-in, per integration. The
              security dashboard is a self-assessment against SOC 2 control families — it is
              not a certification and we don&rsquo;t present it as one.
            </p>
            <div className={styles.note}>
              SELF-ASSESSMENT ONLY
              <br />
              NO THIRD-PARTY AUDIT CLAIMED
            </div>
          </div>
          <div className={styles.controlsGrid}>
            {CONTROLS.map((c) => (
              <div key={c.k} className={styles.controlCell}>
                <div className={styles.controlK}>{c.k}</div>
                <div className={styles.controlV}>{c.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
