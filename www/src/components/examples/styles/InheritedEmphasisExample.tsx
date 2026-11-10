export default function InheritedEmphasisExample() {
  return (
    <div data-dn-emphasis="primary" style={{ display: "grid", gap: "0.75rem" }}>
      <span>Primary scope</span>
      <input data-dn-typable placeholder="Inherited primary input" />
      <button data-dn-clickable type="button">
        Inherited primary button
      </button>
      <div
        data-dn-emphasis="secondary"
        style={{ display: "grid", gap: "0.75rem" }}
      >
        <span>Nested secondary scope</span>
        <input
          data-dn-typable
          data-dn-appearance="ghost"
          placeholder="Inherited secondary ghost input"
        />
        <button data-dn-clickable data-dn-appearance="ghost" type="button">
          Inherited secondary ghost button
        </button>
      </div>
      <button
        data-dn-clickable
        data-dn-appearance="ghost"
        data-dn-emphasis="tertiary"
        type="button"
      >
        Explicit tertiary ghost override
      </button>
    </div>
  );
}
