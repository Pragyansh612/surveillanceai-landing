import Link from "next/link";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bar}>
        <div className={styles.brand}>
          <span className={styles.brandDot} />
          <span className={styles.brandName}>SurveillanceAI</span>
        </div>
        <div className={styles.links}>
          <Link href="#see">PRODUCT</Link>
          <Link href="#trust">SECURITY</Link>
          <Link href="#deploy">DEPLOYMENT</Link>
          <Link href="#investigate">INVESTIGATION</Link>
        </div>
        <div className={styles.tag}>SELF-HOSTED · RTSP / ONVIF</div>
      </div>
    </footer>
  );
}
