"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CameraFeed } from "@/components/ui/CameraFeed";
import { LiveDot } from "@/components/ui/LiveDot";
import { BOX_LEFT_STEPS, HERO_LOG_SOURCE, HERO_PHASES, STRIP_CAMS } from "@/lib/data";
import styles from "./Hero.module.css";

export function Hero() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % 6);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const hot = step >= 2;
  const boxOn = step >= 1;
  const incidentOn = step >= 4;
  const activeLog = HERO_LOG_SOURCE.filter((r) => step >= r.at);
  const clock = `11:42:0${step + 2}`;

  return (
    <section className={styles.section}>
      <div className="wrap">
        <div className={styles.grid}>
          <div>
            <div className={`kicker ${styles.eyebrow}`}>ON-PREMISE VIDEO INTELLIGENCE</div>
            <h1 className={styles.h1}>
              Your cameras see everything.
              <br />
              <span className={styles.h1Sub}>Now they can understand it.</span>
            </h1>
          </div>
          <div className={styles.subCol}>
            <p className={styles.lede}>
              SurveillanceAI turns the cameras you already have into an active monitoring
              system — detection, behaviour, zones and rules running on your own infrastructure.
            </p>
            <div className={styles.ctas}>
              <Link href="#see" className={styles.ctaPrimary}>
                See it in action →
              </Link>
              <Link href="#deploy" className={styles.ctaSecondary}>
                Start with 4 cameras
              </Link>
            </div>
            <div className={styles.fineprint}>
              Self-hosted · Existing cameras · No mandatory cloud subscription
            </div>
          </div>
        </div>
      </div>

      <div className={styles.feedOuter}>
        <div className={styles.feedCard}>
          <div className={styles.feedTop}>
            <div className={styles.feedTopLeft}>
              <LiveDot />
              <span>CAM-04 · LOADING BAY NORTH</span>
              <span>RTSP · 1920×1080 · 25FPS</span>
            </div>
            <div className={styles.feedTopRight}>
              <span>{clock}</span>
              <span>ZONE: RESTRICTED-02</span>
            </div>
          </div>

          <div className={styles.phaseBar}>
            {HERO_PHASES.map((p, i) => (
              <div key={p} className={styles.phaseSeg}>
                <span
                  className={`${styles.phaseDot} ${i <= step ? styles.phaseDotOn : ""} ${i === step ? styles.phaseDotActive : ""}`}
                />
                <span className={`${styles.phaseLabel} ${i === step ? styles.phaseLabelActive : ""}`}>{p}</span>
              </div>
            ))}
          </div>

          <CameraFeed className={styles.feedStage} scanning>
            <div className={styles.zoneBox}>
              <div className={styles.zoneLabel}>RESTRICTED-02</div>
            </div>

            {boxOn && (
              <div
                className={styles.subjectBox}
                style={{
                  left: BOX_LEFT_STEPS[step],
                  borderColor: hot ? "var(--orange)" : "var(--border-light)",
                  animation: hot
                    ? "fadeInUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) both, ringGlow 1.4s ease-out infinite"
                    : undefined,
                }}
              >
                <div className={styles.subjectTag}>
                  <span
                    className={`${styles.subjectTagMain} ${hot ? styles.subjectTagHot : ""}`}
                    style={{ background: hot ? "var(--orange)" : "var(--border-light)" }}
                  >
                    PERSON · TRACK 014
                  </span>
                  <span className={styles.subjectTagConf}>0.94</span>
                </div>
                <div
                  className={styles.subjectTint}
                  style={{ background: hot ? "rgba(255,92,26,.14)" : "transparent" }}
                />
              </div>
            )}

            <div className={styles.logOverlay}>
              {activeLog.map((row) => (
                <div key={row.t} className={styles.logRow}>
                  <span className={styles.logTime}>{row.t}</span>
                  <span style={{ color: row.hot ? "var(--orange)" : "var(--text-dark-3)" }}>{row.txt}</span>
                </div>
              ))}
            </div>

            {incidentOn && (
              <div className={styles.incidentCard}>
                <div className={styles.incidentTop}>
                  <span>INC-2481</span>
                  <span className={styles.incidentSeverity}>HIGH</span>
                </div>
                <div className={styles.incidentTitle}>Unauthorised entry — Restricted-02</div>
                <div className={styles.incidentMeta}>
                  RULE R-114 · CAM-04
                  <br />
                  STATUS: OPEN → ASSIGNED
                </div>
              </div>
            )}
          </CameraFeed>

          <div className={styles.strip}>
            {STRIP_CAMS.map((s) => (
              <div key={s} className={styles.stripCell}>
                <div className={styles.stripLabel}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
