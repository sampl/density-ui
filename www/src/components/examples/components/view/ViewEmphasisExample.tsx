import { View } from "density-ui/react";

export default function ViewEmphasisExample() {
  return (
    <View>
      <View emphasis="primary">
        <span data-dn-label>Primary</span>
      </View>
      <View emphasis="secondary">
        <span data-dn-label>Secondary</span>
      </View>
      <View emphasis="outline">
        <span data-dn-label>Outline</span>
      </View>
      <View emphasis="ghost-primary">
        <span data-dn-label>Ghost primary</span>
      </View>
      <View emphasis="ghost-secondary">
        <span data-dn-label>Ghost secondary</span>
      </View>
      <View emphasis="ghost-tertiary">
        <span data-dn-label>Ghost tertiary</span>
      </View>
    </View>
  );
}
