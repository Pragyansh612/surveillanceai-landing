import type { Industry } from "@/lib/data";
import { CameraFeed } from "./CameraFeed";
import { LiveDot } from "./LiveDot";
import { Reveal } from "./Reveal";
import styles from "./IndustryCard.module.css";

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Reveal id={industry.key} className={styles.card} style={{ scrollMarginTop: 88 }}>
      <div className={styles.head}>
        <span className={styles.icon}>{industry.icon}</span>
        <span className={styles.title}>{industry.title}</span>
      </div>
      <p className={styles.summary}>{industry.summary}</p>
      <div className={styles.body}>
        <div className={styles.capabilities}>
          {industry.capabilities.map((c) => (
            <div key={c} className={styles.cap}>
              <span className={styles.capMark} />
              <span>{c}</span>
            </div>
          ))}
        </div>
        <div className={styles.scenario}>
          <CameraFeed className={styles.scenarioFeed} label={null} scanning>
            <div className={styles.scenarioFeedTop}>
              <LiveDot label="SCENARIO REPLAY" />
              <span>{industry.icon} {industry.title.split(",")[0].split("&")[0].trim().toUpperCase()}</span>
            </div>
            <div className={styles.scenarioFeedBox} />
          </CameraFeed>
          <div className={styles.scenarioLabel}>WHAT HAPPENS</div>
          <p className={styles.scenarioText}>{industry.scenario}</p>
        </div>
      </div>
    </Reveal>
  );
}
