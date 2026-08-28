import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./CtaBand.module.css";

export function CtaBand({
  title,
  titleSub,
}: {
  title: string;
  titleSub?: string;
}) {
  return (
    <section className={styles.section}>
      <div className="wrap">
        <Reveal>
          <h2 className={styles.h2}>
            {title} {titleSub && <span className={styles.h2Sub}>{titleSub}</span>}
          </h2>
          <div className={styles.ctas}>
            <Link href="/#see" className={styles.ctaPrimary}>
              See it in action →
            </Link>
            <Link href="/#deploy" className={styles.ctaSecondary}>
              Start with 4 cameras
            </Link>
            <span className={styles.fineprint}>
              Self-hosted · Existing cameras · No mandatory cloud subscription
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
