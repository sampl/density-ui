export default function InheritedEmphasisExample() {
  return (
    <div data-dn-emphasis="primary" style={{ display: "grid", gap: "0.75rem" }}>
      <span>Primary scope</span>
      <input data-dn-typable placeholder="Inherited primary input" />
      <button data-dn-clickable type="button">
        Inherited primary button
      </button>
      <div
        data-dn-emphasis="ghost-secondary"
        style={{ display: "grid", gap: "0.75rem" }}
      >
        <span>Nested ghost secondary scope</span>
        <input data-dn-typable placeholder="Inherited ghost secondary input" />
        <button data-dn-clickable type="button">
          Inherited ghost secondary button
        </button>
      </div>
      <button data-dn-clickable data-dn-emphasis="ghost-tertiary" type="button">
        Explicit ghost tertiary override
      </button>
    </div>
  );
}
