import { Timeline, View } from "density-ui/react";

const items = [{ id: "ready", title: "Ready" }];

export default function TimelineSizeExample() {
  return (
    <View padding="md">
      <Timeline aria-label="2xs timeline" items={items} size="2xs" />
      <Timeline aria-label="xs timeline" items={items} size="xs" />
      <Timeline aria-label="sm timeline" items={items} size="sm" />
      <Timeline aria-label="md timeline" items={items} size="md" />
      <Timeline aria-label="lg timeline" items={items} size="lg" />
      <Timeline aria-label="xl timeline" items={items} size="xl" />
      <Timeline aria-label="2xl timeline" items={items} size="2xl" />
      <Timeline aria-label="3xl timeline" items={items} size="3xl" />
    </View>
  );
}
