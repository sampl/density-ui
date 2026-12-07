import { MeterRadial, Tooltip, type MeterRadialSize } from "density-ui/react";

export function ExampleContextMeter({
  percent,
  size = "2xs",
}: {
  percent: number;
  size?: MeterRadialSize;
}) {
  const value = `${percent}%`;

  return (
    <Tooltip
      content={`${value} of context window used`}
      trigger={
        <MeterRadial
          aria-label="Context window usage"
          className="example-context-meter"
          emphasis="tertiary"
          size={size}
          thickness="sm"
          tabIndex={0}
          value={percent}
          valueText={value}
        />
      }
    />
  );
}
