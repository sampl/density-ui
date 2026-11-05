import { MeterLinear } from "density-ui/react";

export default function MeterLinearDirectionExample() {
  return (
    <div dir="rtl" style={{ width: "100%" }}>
      <MeterLinear label="Storage used" value={64} showValue />
    </div>
  );
}
