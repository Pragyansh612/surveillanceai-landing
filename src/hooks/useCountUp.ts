"use client";

import { useEffect, useState } from "react";

/**
 * Tweens the numeric portion of a stat string (e.g. "23", "14 DAYS") from 0
 * once `start` flips true. Non-numeric values pass through unchanged.
 */
export function useCountUp(value: string, start: boolean, duration = 900) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start || target === null) return;
    const startTime = performance.now();

    let frame: number;
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * target));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target, duration]);

  if (target === null) return value;
  return `${start ? n : 0}${suffix}`;
}
