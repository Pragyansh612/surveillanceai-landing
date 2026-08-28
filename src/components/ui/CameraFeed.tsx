import type { CSSProperties, ReactNode } from "react";
import styles from "./CameraFeed.module.css";

export function CameraFeed({
  children,
  style,
  className,
  tight = false,
  label = "CAMERA FEED",
  vignette = true,
  scanning = false,
  scanDelay = 0,
}: {
  children?: ReactNode;
  style?: CSSProperties;
  className?: string;
  tight?: boolean;
  label?: string | null;
  vignette?: boolean;
  scanning?: boolean;
  scanDelay?: number;
}) {
  return (
    <div className={`${styles.feed} ${tight ? styles.feedTight : ""} ${className ?? ""}`} style={style}>
      {vignette && <div className={styles.vignette} />}
      {label && <div className={styles.centerLabel}>{label}</div>}
      {scanning && <div className={styles.scanline} style={scanDelay ? { animationDelay: `-${scanDelay}ms` } : undefined} />}
      {children}
    </div>
  );
}
