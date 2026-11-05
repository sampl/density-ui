import { MeterLinear } from "density-ui/react";

export default function MeterLinearExample() {
  return (
    <div style={{ width: "100%" }}>
      <MeterLinear aria-label="Storage used" value={64} />
    </div>
  );
}
