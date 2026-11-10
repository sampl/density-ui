import { Heading, View } from "density-ui/react";

export default function ViewEmphasisExample() {
  return (
    <View>
      <View border="border" emphasis="primary">
        <Heading padding={false} title={<code>emphasis="primary"</code>} />
        <span data-dn-label>Primary</span>
      </View>
      <View border="border" emphasis="secondary">
        <Heading padding={false} title={<code>emphasis="secondary"</code>} />
        <span data-dn-label>Secondary</span>
      </View>
      <View border="border" emphasis="tertiary">
        <Heading padding={false} title={<code>emphasis="tertiary"</code>} />
        <span data-dn-label>Tertiary</span>
      </View>
    </View>
  );
}
