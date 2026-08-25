export function LiveDot({ label = "LIVE" }: { label?: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        color: "var(--orange)",
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        letterSpacing: "0.05em",
      }}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: "var(--orange)",
          animation: "livePulse 1.6s ease-in-out infinite",
        }}
      />
      {label}
    </span>
  );
}
