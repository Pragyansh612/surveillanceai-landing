import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import styles from "./ContentSection.module.css";

export function ContentSection({
  id,
  kicker,
  title,
  lede,
  dark = false,
  children,
}: {
  id?: string;
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`${styles.section} ${dark ? styles.dark : styles.light}`}>
      <div className="wrap">
        <Reveal className={styles.intro}>
          <div>
            <div className={`${dark ? "kickerDark" : "kicker"} ${styles.kicker}`}>{kicker}</div>
            <h2 className={styles.h2}>{title}</h2>
          </div>
          {lede && <p className={styles.lede}>{lede}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
