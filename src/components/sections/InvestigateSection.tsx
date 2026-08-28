"use client";

import { CameraFeed } from "@/components/ui/CameraFeed";
import { Reveal } from "@/components/ui/Reveal";
import { TypeLine } from "@/components/ui/TypeLine";
import { INV_STEPS, RESULT_COUNT_LABEL, RESULTS, SEARCH_QUERY } from "@/lib/data";
import styles from "./InvestigateSection.module.css";

export function InvestigateSection() {
  return (
    <section id="investigate" className={styles.section}>
      <div className="wrap">
        <Reveal className={styles.intro}>
          <div className="kickerDark" style={{ marginBottom: 24 }}>
            07 — INVESTIGATE
          </div>
          <h2 className={styles.h2}>When something happens, find the answer.</h2>
          <p className={styles.lede}>
            Search recorded footage the way you&rsquo;d describe it out loud. Results carry
            camera, timestamp, track and confidence — and everything you attach to an
            investigation is hashed.
          </p>
        </Reveal>

        <div className={styles.panel}>
          <div className={styles.searchBar}>
            <span className={styles.searchLabel}>SEARCH</span>
            <span className={styles.searchText}>
              <TypeLine text={SEARCH_QUERY} speed={34} loop pauseMs={3200} />
            </span>
          </div>

          <div className={styles.body}>
            <div className={styles.resultsPanel}>
              <div className={styles.resultCount}>{RESULT_COUNT_LABEL}</div>
              {RESULTS.map((r, i) => (
                <Reveal key={r.title} delay={i * 70} className={styles.resultRow}>
                  <CameraFeed className={styles.resultThumb} tight label={null}>
                    <div className={styles.resultThumbBox} />
                  </CameraFeed>
                  <div>
                    <div className={styles.resultTitle}>{r.title}</div>
                    <div className={styles.resultMeta}>{r.meta}</div>
                  </div>
                  <div className={styles.resultConf}>{r.conf}</div>
                </Reveal>
              ))}
            </div>
            <div className={styles.invPanel}>
              <div className={styles.invLabel}>INVESTIGATION INV-0071</div>
              <div>
                {INV_STEPS.map((s, i) => (
                  <div key={s.t + s.e} className={styles.invStep}>
                    <div className={styles.invStepMarker}>
                      <div
                        className={styles.invDot}
                        style={{ background: s.hot ? "var(--orange)" : "var(--text-dark-3)" }}
                      />
                      {i < INV_STEPS.length - 1 && <div className={styles.invLine} />}
                    </div>
                    <div>
                      <div className={styles.invTime}>{s.t}</div>
                      <div className={styles.invEvent}>{s.e}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.hashBlock}>
                SHA-256 · EVIDENCE INTEGRITY
                <br />
                <span className={styles.hashValue}>
                  9f2c4b7e10a83d55c6e1fb02d7a94c38e5b0716d2f8ac41930bd6e8c7a52f1d4
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
