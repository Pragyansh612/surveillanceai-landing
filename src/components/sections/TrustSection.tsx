import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ARCH, CONTROLS } from "@/lib/data";
import styles from "./TrustSection.module.css";

export function TrustSection() {
  return (
    <section id="trust" className={styles.section}>
      <div className="wrap">
        <Reveal>
          <div className="kicker" style={{ marginBottom: 44 }}>
            05 — TRUST
          </div>
          <h2 className={styles.h2}>Your cameras stay where your cameras are.</h2>
        </Reveal>

        <div className={styles.archGrid}>
          {ARCH.map((a, i) => (
            <Reveal key={a.step} delay={i * 80} className={styles.archCell}>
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
            </Reveal>
          ))}
        </div>

        <div className={styles.bottom}>
          <Reveal>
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
            <Link
              href="/security"
              style={{
                display: "inline-block",
                marginTop: 18,
                fontSize: 13.5,
                fontWeight: 500,
                color: "var(--orange)",
              }}
            >
              Read the full security & compliance breakdown →
            </Link>
          </Reveal>
          <div className={styles.controlsGrid}>
            {CONTROLS.map((c, i) => (
              <Reveal key={c.k} delay={i * 50} className={styles.controlCell}>
                <div className={styles.controlK}>{c.k}</div>
                <div className={styles.controlV}>{c.v}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
