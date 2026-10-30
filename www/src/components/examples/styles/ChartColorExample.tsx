const chartColors = [
  {
    description: "Categorical series 1",
    token: "--dn-color-chart-series-1",
  },
  {
    description: "Categorical series 2",
    token: "--dn-color-chart-series-2",
  },
  {
    description: "Categorical series 3",
    token: "--dn-color-chart-series-3",
  },
  {
    description: "Categorical series 4",
    token: "--dn-color-chart-series-4",
  },
  {
    description: "Categorical series 5",
    token: "--dn-color-chart-series-5",
  },
  {
    description: "Categorical series 6",
    token: "--dn-color-chart-series-6",
  },
  {
    description: "Positive value",
    token: "--dn-color-chart-positive",
  },
  {
    description: "Negative value",
    token: "--dn-color-chart-negative",
  },
  {
    description: "Axis",
    token: "--dn-color-chart-axis",
  },
  {
    description: "Grid",
    token: "--dn-color-chart-grid",
  },
  {
    description: "Label",
    token: "--dn-color-chart-label",
  },
] as const;

export default function ChartColorExample() {
  return (
    <div
      aria-label="Chart color tokens"
      style={{ display: "grid", gap: "0.5rem" }}
    >
      {chartColors.map(({ description, token }) => (
        <div
          key={token}
          style={{
            alignItems: "center",
            backgroundColor: "var(--dn-color-background)",
            border: "1px solid var(--dn-color-border)",
            display: "flex",
            gap: "0.5rem",
            minWidth: 0,
            padding: "0.75rem",
            width: "100%",
          }}
        >
          <span
            aria-label={`${description}: ${token}`}
            style={{
              backgroundColor: `var(${token})`,
              flex: "0 0 auto",
              height: "28px",
              width: "28px",
            }}
          />
          <div style={{ minWidth: 0 }}>
            <span data-dn-size="xs">{description}</span>
            <span
              data-dn-size="xs"
              style={{ color: "var(--dn-color-text-muted)" }}
            >
              {token}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
