import Link from "next/link";
import { CameraFeed } from "@/components/ui/CameraFeed";
import styles from "./CloseSection.module.css";

export function CloseSection() {
  return (
    <section id="close" className={styles.section}>
      <div className="wrap">
        <h2 className={styles.h2}>
          Stop reviewing yesterday. <span className={styles.h2Sub}>Start responding to today.</span>
        </h2>
        <div className={styles.ctas}>
          <Link href="#see" className={styles.ctaPrimary}>
            See it in action →
          </Link>
          <Link href="#deploy" className={styles.ctaSecondary}>
            Start with 4 cameras
          </Link>
          <span className={styles.fineprint}>
            Self-hosted · Existing cameras · No mandatory cloud subscription
          </span>
        </div>
      </div>

      <div className={styles.overviewOuter}>
        <div className={styles.overviewCard}>
          <div className={styles.overviewTop}>
            <span>SITE 01 · 8 CAMERAS · LOCAL INFERENCE</span>
            <span className={styles.overviewLive}>● LIVE</span>
          </div>
          <CameraFeed className={styles.overviewStage} label="OPERATIONS OVERVIEW">
            <div className={styles.overviewBoxA} />
            <div className={styles.overviewBoxB} />
            <div className={styles.overviewBadges}>
              <span className={styles.badgeOrange}>1 RULE TRIGGERED</span>
              <span className={styles.badgeDark}>14 TRACKS ACTIVE</span>
            </div>
          </CameraFeed>
        </div>
      </div>
    </section>
  );
}
