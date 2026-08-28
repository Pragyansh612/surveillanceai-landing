import { Reveal } from "./Reveal";
import styles from "./HashBlock.module.css";

export function HashBlock({ label, value }: { label: string; value: string }) {
  return (
    <Reveal className={styles.block}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
    </Reveal>
  );
}
