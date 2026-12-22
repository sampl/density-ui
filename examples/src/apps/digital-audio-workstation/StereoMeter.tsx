import { MeterLinear, View } from "density-ui/react";

const thresholds = [
  { from: 0, color: "green" },
  { from: 75, color: "yellow" },
  { from: 95, color: "red" },
] as const;

export function StereoMeter({
  levels,
  label,
}: {
  levels: number[];
  label: string;
}) {
  return (
    <View
      role="img"
      aria-label={label}
      orientation="horizontal"
      height="full"
      width="auto"
      gap="2xs"
    >
      {levels.map((value, side) => (
        <MeterLinear
          key={side}
          aria-hidden="true"
          orientation="vertical"
          thickness="lg"
          segments={13}
          thresholds={thresholds}
          value={value}
        />
      ))}
    </View>
  );
}
