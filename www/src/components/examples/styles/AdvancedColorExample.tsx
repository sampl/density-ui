export default function AdvancedColorExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
      <button
        data-dn-clickable
        data-dn-color="success"
        data-dn-emphasis="primary"
        type="button"
      >
        Success
      </button>
      <button
        data-dn-clickable
        data-dn-color="warning"
        data-dn-emphasis="secondary"
        type="button"
      >
        Warning
      </button>
      <button
        data-dn-clickable
        data-dn-color="destructive"
        data-dn-appearance="outline"
        data-dn-emphasis="primary"
        type="button"
      >
        Destructive
      </button>
    </div>
  );
}
