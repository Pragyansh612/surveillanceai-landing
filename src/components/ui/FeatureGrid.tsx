import type { CSSProperties } from "react";
import type { FeatureCard } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./FeatureGrid.module.css";

// Picks the largest column count (up to `max`) that divides `n` evenly, so a
// grid never ends a row with one lonely, half-empty cell.
function bestCols(n: number, max: number) {
  for (let c = Math.min(max, n); c >= 1; c--) {
    if (n % c === 0) return c;
  }
  return max;
}

export function FeatureGrid({ items, dark = false }: { items: FeatureCard[]; dark?: boolean }) {
  const cssVars = {
    "--grid-cols-sm": bestCols(items.length, 2),
    "--grid-cols-lg": bestCols(items.length, 3),
  } as CSSProperties;

  return (
    <div className={`${styles.grid} ${dark ? styles.dark : ""}`} style={cssVars}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 3) * 60} className={styles.card}>
          <div className={styles.title}>{item.title}</div>
          <div className={styles.desc}>{item.desc}</div>
        </Reveal>
      ))}
    </div>
  );
}
