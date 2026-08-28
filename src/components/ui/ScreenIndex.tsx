import { SCREENS } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./ScreenIndex.module.css";

export function ScreenIndex() {
  return (
    <div className={styles.grid}>
      {SCREENS.map((s, i) => (
        <Reveal key={s.route} delay={(i % 8) * 25} className={styles.cell}>
          <div className={styles.label}>{s.label}</div>
          <div className={styles.route}>{s.route}</div>
        </Reveal>
      ))}
    </div>
  );
}
