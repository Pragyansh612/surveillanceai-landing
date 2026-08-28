"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { TypeLine } from "@/components/ui/TypeLine";
import { PRESETS } from "@/lib/data";
import styles from "./RuleBuilder.module.css";

export function RuleBuilder() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [resolved, setResolved] = useState(false);

  const preset = PRESETS[presetIdx];

  const pickPreset = (i: number) => {
    if (i === presetIdx) return;
    setResolved(false);
    setPresetIdx(i);
  };

  return (
    <section className={styles.section}>
      <div className="wrap">
        <Reveal className={styles.intro}>
          <div className="kicker" style={{ marginBottom: 24 }}>
            03 — DECIDE
          </div>
          <h2 className={styles.h2}>
            Write the rule
            <br />
            in a sentence.
          </h2>
          <p className={styles.lede}>
            Describe what should not happen. SurveillanceAI resolves it into a structured
            rule — condition, zone, duration, severity, action — that you can review before
            it goes live.
          </p>
        </Reveal>

        <div className={styles.grid}>
          <div className={styles.left}>
            <div className={styles.label}>NEW RULE — PLAIN LANGUAGE</div>
            <div className={styles.typedBox}>
              <TypeLine
                key={preset.id}
                text={preset.q}
                speed={26}
                onDone={() => setResolved(true)}
              />
            </div>
            <div className={styles.presets}>
              {PRESETS.map((p, i) => (
                <button
                  key={p.tag}
                  onClick={() => pickPreset(i)}
                  className={`${styles.preset} ${i === presetIdx ? styles.presetActive : ""}`}
                  type="button"
                >
                  {p.tag}
                </button>
              ))}
            </div>
            <div className={styles.resolveRow}>
              <span
                className={styles.resolveDot}
                style={{ background: resolved ? "var(--orange)" : "var(--border-light)" }}
              />
              {resolved ? "RESOLVED TO STRUCTURED RULE" : "PARSING…"}
            </div>
          </div>

          <div className={styles.right} style={{ opacity: resolved ? 1 : 0.35 }}>
            <div className={styles.ruleTop}>
              <span>{preset.id}</span>
              <span className={styles.ruleStatus}>{resolved ? "ACTIVE" : "DRAFT"}</span>
            </div>
            <div className={styles.ruleTitle}>{preset.title}</div>
            <div>
              {preset.fields.map((f) => (
                <div key={f.k} className={styles.fieldRow}>
                  <span className={styles.fieldK}>{f.k}</span>
                  <span
                    className={styles.fieldV}
                    style={{ color: f.hot ? "var(--orange)" : "var(--text-dark-2)" }}
                  >
                    {f.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
