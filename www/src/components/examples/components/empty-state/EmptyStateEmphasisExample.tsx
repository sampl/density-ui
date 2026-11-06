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
        emphasis="ghost-secondary"
        title="Ghost secondary"
        subtitle="No matching employees."
      />
      <EmptyState
        emphasis="ghost-tertiary"
        title="Ghost tertiary"
        subtitle="No matching employees."
      />
    </View>
  );
}
