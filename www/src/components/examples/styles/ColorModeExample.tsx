function ColorModePanel({ mode }: { mode: "light" | "dark" }) {
  return (
    <div
      data-dn-theme={`density-modern-${mode}`}
      data-dn-depth="1"
      style={{ minWidth: 0, padding: "1rem" }}
    >
      <div style={{ color: "var(--dn-color-text)" }}>
        <span data-dn-size="xs" style={{ fontWeight: 500 }}>
          {mode}
        </span>
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
          <button data-dn-clickable data-dn-emphasis="primary" type="button">
            Primary
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ColorModeExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.75rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      }}
    >
      <ColorModePanel mode="light" />
      <ColorModePanel mode="dark" />
    </div>
  );
}
