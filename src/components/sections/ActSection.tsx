import { Reveal } from "@/components/ui/Reveal";
import { CHAIN, META, TRAIL } from "@/lib/data";
import styles from "./ActSection.module.css";

export function ActSection() {
  return (
    <section id="act" className={styles.section}>
      <div className="wrap">
        <Reveal className={styles.intro}>
          <div>
            <div className="kickerDark" style={{ marginBottom: 24 }}>
              04 — ACT
            </div>
            <h2 className={styles.h2}>
              Detection is
              <br />
              the easy part.
            </h2>
          </div>
          <p className={styles.lede}>
            A detection that nobody acts on is noise. Every triggered rule becomes an alert,
            an AI verification pass, an incident with an owner, and a status that has to
            change before it closes.
          </p>
        </Reveal>

        <div className={styles.chain}>
          {CHAIN.map((c, i) => (
            <Reveal key={c.t} delay={i * 60} className={styles.chainCell}>
              <div className={styles.chainTime}>{c.t}</div>
              <div
                className={styles.chainDot}
                style={{ background: c.hot ? "var(--orange)" : "var(--muted-dark-1)" }}
              />
              <div className={styles.chainTitle}>{c.title}</div>
              <div className={styles.chainSub}>{c.sub}</div>
            </Reveal>
          ))}
        </div>

        <div className={styles.detail}>
          <div className={styles.trailPanel}>
            <div className={styles.trailTop}>
              <div className={styles.trailLabel}>INCIDENT INC-2481 · AUDIT TRAIL</div>
              <div className={styles.trailBadge}>HIGH</div>
            </div>
            <div>
              {TRAIL.map((r) => (
                <div key={r.t + r.s} className={styles.trailRow}>
                  <span className={styles.trailTime}>{r.t}</span>
                  <span className={styles.trailEvent}>{r.e}</span>
                  <span
                    className={styles.trailStatus}
                    style={{ color: r.hot ? "var(--orange)" : "var(--text-dark-3)" }}
                  >
                    {r.s}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.assignPanel}>
            <div>
              <div className={styles.assignLabel}>ASSIGNMENT</div>
              <div className={styles.assignName}>D. Okonkwo</div>
              <div className={styles.assignRole}>SECURITY OPERATOR · SHIFT B</div>
            </div>
            <div className={styles.metaList}>
              {META.map((m) => (
                <div key={m.k} className={styles.metaRow}>
                  <span className={styles.metaK}>{m.k}</span>
                  <span className={styles.metaV}>{m.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
