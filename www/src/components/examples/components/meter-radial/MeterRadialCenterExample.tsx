import { MeterRadial, Stat } from "density-ui/react";

export default function MeterRadialCenterExample() {
  return (
    <MeterRadial
      style={{ width: 120 }}
      aria-label="Battery level"
      value={64}
      sweepAngle={240}
    >
      <Stat value={64} unit="%" label="Battery" orientation="vertical" />
    </MeterRadial>
  );
}
