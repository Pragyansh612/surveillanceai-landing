import { CameraFeed } from "@/components/ui/CameraFeed";
import { FEEDS, SEE_STATS } from "@/lib/data";
import styles from "./SeeSection.module.css";

export function SeeSection() {
  return (
    <section id="see" className={styles.section}>
      <div className={styles.intro}>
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
      </div>

      <div className={styles.panelOuter}>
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
            {FEEDS.map((f) => {
              const color = f.state === "RULE" ? "var(--orange)" : "var(--border-light)";
              const dotColor = f.state === "RULE" ? "var(--orange)" : "var(--muted-dark-1)";
              return (
                <CameraFeed key={f.id} className={styles.tile} label={null}>
                  <div className={styles.tileTop}>
                    <span>{f.id}</span>
                    <span style={{ color: dotColor }}>● {f.state}</span>
                  </div>
                  <div
                    className={styles.tileBox}
                    style={{ left: f.bx, top: f.by, width: f.bw, height: f.bh, border: `1.5px solid ${color}` }}
                  >
                    <div className={styles.tileBoxLabel} style={{ background: color }}>
                      {f.label}
                    </div>
                  </div>
                  {f.zone && <div className={styles.tileZone} />}
                  <div className={styles.tileName}>{f.name}</div>
                </CameraFeed>
              );
            })}
          </div>

          <div className={styles.statsRow}>
            {SEE_STATS.map((s) => (
              <div key={s.k} className={styles.stat}>
                <div className={styles.statV}>{s.v}</div>
                <div className={styles.statK}>{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.spacer} />
    </section>
  );
}
