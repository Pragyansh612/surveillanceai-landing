import Link from "next/link";
import { NAV_LINKS } from "@/lib/data";
import styles from "./Nav.module.css";

export function Nav() {
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link href="#" className={styles.brand}>
          <span className={styles.brandDot} />
          <span className={styles.brandName}>SurveillanceAI</span>
        </Link>
        <nav className={styles.links}>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className={styles.actions}>
          <Link href="#deploy" className={styles.docsLink}>
            Docs
          </Link>
          <Link href="#close" className={styles.cta}>
            Start with 4 cameras
          </Link>
        </div>
      </div>
    </header>
  );
}
