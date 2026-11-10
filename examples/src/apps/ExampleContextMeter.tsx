import { MeterRadial, Tooltip } from "density-ui/react";

export function ExampleContextMeter({ percent }: { percent: number }) {
  const value = `${percent}%`;

  return (
    <Tooltip
      content={`${value} of context window used`}
      trigger={
        <MeterRadial
          aria-label="Context window usage"
          className="example-context-meter"
          emphasis="ghost-tertiary"
          size="2xs"
          tabIndex={0}
          value={percent}
          valueText={value}
        />
      }
    />
  );
}
