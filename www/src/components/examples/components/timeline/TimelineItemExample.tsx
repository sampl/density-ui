import { Text, Timeline, View } from "density-ui/react";
export default function TimelineItemExample() {
  return (
    <View gap="lg" padding={false}>
      {(["vertical", "horizontal"] as const).map((textOrientation) => (
        <View key={textOrientation} gap="xs" padding={false}>
          <Text title>
            {textOrientation === "vertical" ? "Vertical" : "Horizontal"}
          </Text>
          <Timeline
            aria-label={`Build activity (${textOrientation})`}
            textOrientation={textOrientation}
            items={[
              {
                id: "ready",
                title: "Ready",
                subtitle: "Preview generated",
                meta: "10:28",
                childrenStart: "✓",
                childrenEnd: "Open",
              },
            ]}
          />
        </View>
      ))}
    </View>
  );
}
