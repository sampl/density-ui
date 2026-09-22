const emphasisValues = [
  "primary",
  "secondary",
  "outline",
  "ghost-secondary",
  "ghost-tertiary",
];

export default function AdvancedEmphasisExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
      {emphasisValues.map((emphasis) => (
        <button
          data-dn-clickable
          data-dn-emphasis={emphasis}
          key={emphasis}
          type="button"
        >
          {emphasis}
        </button>
      ))}
    </div>
  );
}
