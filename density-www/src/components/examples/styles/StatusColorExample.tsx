export default function StatusColorExample() {
  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        <span data-dn-color="destructive">Blocked</span>
        <span data-dn-color="warning">Needs review</span>
        <span data-dn-color="success">Live</span>
      </div>
      <div data-dn-color="warning">Usage is near the project limit.</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        <button data-dn-clickable data-dn-color="destructive" type="button">
          Delete
        </button>
        <button data-dn-clickable data-dn-color="warning" type="button">
          Pause
        </button>
        <button data-dn-clickable data-dn-color="success" type="button">
          Publish
        </button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        <div data-dn-color="success">Healthy</div>
        <div data-dn-color="destructive">Errors: 18</div>
      </div>
      <div data-dn-color="success">Preview published</div>
    </div>
  );
}
