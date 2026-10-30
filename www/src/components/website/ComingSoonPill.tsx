/** Site-owned status pill for unavailable documentation sections. */
export function ComingSoonPill({ label = "Soon" }: { label?: string }) {
  return (
    <span
      style={{
        alignItems: "center",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "0.25rem",
        color: "color-mix(in srgb, var(--text-muted) 72%, var(--surface))",
        display: "inline-flex",
        flex: "0 0 auto",
        fontSize: "var(--text-size-xs)",
        fontWeight: 400,
        lineHeight: 1,
        padding: "0.125rem 0.25rem",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}
