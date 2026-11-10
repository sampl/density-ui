import { EmptyState, View } from "density-ui/react";

export default function EmptyStateEmphasisExample() {
  return (
    <View padding={false}>
      <EmptyState
        emphasis="primary"
        title="Primary"
        subtitle="No matching employees."
      />
      <EmptyState
        emphasis="secondary"
        title="Secondary"
        subtitle="No matching employees."
      />
      <EmptyState
        emphasis="tertiary"
        title="Tertiary"
        subtitle="No matching employees."
      />
    </View>
  );
}
