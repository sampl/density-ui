const sizes = ["xs", "sm", "md", "lg"];

export default function AdvancedSizeExample() {
  return (
    <div
      style={{
        alignItems: "center",
        display: "flex",
        flexWrap: "wrap",
        gap: "0.75rem",
      }}
    >
      {sizes.map((size) => (
        <button data-dn-clickable data-dn-size={size} key={size} type="button">
          {size}
        </button>
      ))}
    </div>
  );
}
