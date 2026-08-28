import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import styles from "./PageHeader.module.css";

export function PageHeader({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: ReactNode;
  lede: ReactNode;
}) {
  return (
    <section className={styles.section}>
      <div className="wrap">
        <Reveal>
          <div className={`kicker ${styles.kicker}`}>{kicker}</div>
          <h1 className={styles.h1}>{title}</h1>
          <p className={styles.lede}>{lede}</p>
        </Reveal>
      </div>
    </section>
  );
}
