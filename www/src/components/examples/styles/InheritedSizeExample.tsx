export default function InheritedSizeExample() {
  return (
    <div data-dn-size="lg" style={{ display: "grid", gap: "0.75rem" }}>
      <label>
        <span>Inherited label</span>
        <input
          data-dn-emphasis="primary"
          data-dn-typable
          defaultValue=""
          placeholder="Inherited input"
        />
      </label>
      <button data-dn-clickable type="button">
        Inherited button
      </button>
      <button data-dn-clickable data-dn-size="xs" type="button">
        Explicit xs override
      </button>
    </div>
  );
}
