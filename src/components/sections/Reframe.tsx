import { Reveal } from "@/components/ui/Reveal";
import { THREE_QUESTIONS } from "@/lib/data";
import styles from "./Reframe.module.css";

export function Reframe() {
  return (
    <section className={styles.section}>
      <div className="wrap">
        <Reveal className={styles.intro}>
          <div className="kickerDark" style={{ marginBottom: 40 }}>
            01 — THE REFRAME
          </div>
          <h2 className={styles.lead}>Most CCTV answers one question.</h2>
          <div className={styles.big}>&ldquo;What happened?&rdquo;</div>
        </Reveal>

        <div className={styles.divider} />

        <div className={styles.body}>
          <div className={styles.answers}>SurveillanceAI answers three.</div>
          <div className={styles.list}>
            {THREE_QUESTIONS.map((q, i) => (
              <Reveal key={q.n} delay={i * 90} className={styles.row}>
                <div className={styles.rowN}>{q.n}</div>
                <div className={styles.rowQ}>{q.q}</div>
                <div className={styles.rowD}>{q.d}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
