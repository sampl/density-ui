const treatments = [
  { appearance: "filled", emphasis: "primary" },
  { appearance: "filled", emphasis: "secondary" },
  { appearance: "outline", emphasis: "primary" },
  { appearance: "outline", emphasis: "secondary" },
  { appearance: "ghost", emphasis: "primary" },
  { appearance: "ghost", emphasis: "secondary" },
  { appearance: "ghost", emphasis: "tertiary" },
] as const;

export default function AdvancedEmphasisExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
      {treatments.map(({ appearance, emphasis }) => (
        <button
          data-dn-clickable
          data-dn-appearance={appearance}
          data-dn-emphasis={emphasis}
          key={`${emphasis} ${appearance}`}
          type="button"
        >
          {emphasis} {appearance}
        </button>
      ))}
    </div>
  );
}
