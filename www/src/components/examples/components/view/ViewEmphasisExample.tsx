import { Heading, View } from "density-ui/react";

export default function ViewEmphasisExample() {
  return (
    <View padding="md">
      <View padding="md" border="border" emphasis="primary">
        <Heading padding="none" title={<code>emphasis="primary"</code>} />
        <span data-dn-label>Primary</span>
      </View>
      <View padding="md" border="border" emphasis="secondary">
        <Heading padding="none" title={<code>emphasis="secondary"</code>} />
        <span data-dn-label>Secondary</span>
      </View>
      <View padding="md" border="border" emphasis="tertiary">
        <Heading padding="none" title={<code>emphasis="tertiary"</code>} />
        <span data-dn-label>Tertiary</span>
      </View>
    </View>
  );
}
