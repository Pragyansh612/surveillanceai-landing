"use client";

import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";
import styles from "./Reveal.module.css";

export function Reveal({
  children,
  className,
  style,
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  id?: string;
}) {
  const { ref, inView } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      id={id}
      className={`${styles.reveal} ${inView ? styles.shown : ""} ${className ?? ""}`}
      style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}
    >
      {children}
    </div>
  );
}
