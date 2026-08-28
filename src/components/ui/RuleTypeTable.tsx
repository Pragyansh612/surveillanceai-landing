import { RULE_TYPES } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./RuleTypeTable.module.css";

export function RuleTypeTable() {
  return (
    <div className={styles.table}>
      {RULE_TYPES.map((r, i) => (
        <Reveal key={r.type} delay={(i % 7) * 30} className={styles.row}>
          <span className={styles.type}>{r.type}</span>
          <span className={styles.catches}>{r.catches}</span>
        </Reveal>
      ))}
    </div>
  );
}
