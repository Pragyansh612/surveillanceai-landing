"use client";

import { useEffect, useRef, useState } from "react";

export function TypeLine({
  text,
  speed = 40,
  loop = false,
  pauseMs = 2600,
  onDone,
}: {
  text: string;
  speed?: number;
  loop?: boolean;
  pauseMs?: number;
  onDone?: () => void;
}) {
  const [n, setN] = useState(0);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    let typeId: ReturnType<typeof setInterval> | undefined;
    let resetId: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      let i = 0;
      setN(0);
      typeId = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) {
          clearInterval(typeId);
          onDoneRef.current?.();
          if (loop) {
            resetId = setTimeout(start, pauseMs);
          }
        }
      }, speed);
    };

    start();
    return () => {
      clearInterval(typeId);
      clearTimeout(resetId);
    };
  }, [text, speed, loop, pauseMs]);

  return (
    <>
      {text.slice(0, n)}
      <span
        style={{
          display: "inline-block",
          width: "9px",
          height: "1.05em",
          background: "var(--orange)",
          verticalAlign: "-0.18em",
          marginLeft: "3px",
          animation: "caret 1s step-end infinite",
        }}
      />
    </>
  );
}
