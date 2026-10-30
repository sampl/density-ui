import { View } from "density-ui/react";

export default function NumberTypographyExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <span data-dn-emphasis="primary">Primary 123,456.78</span>
      <span data-dn-emphasis="secondary">Secondary 123,456.78</span>
      <span data-dn-emphasis="ghost-secondary">Ghost secondary 123,456.78</span>
      <span data-dn-emphasis="ghost-tertiary">Ghost tertiary 123,456.78</span>
      <span data-dn-emphasis="primary" data-dn-font-family="mono">
        Monospace 123,456.78
      </span>
    </View>
  );
}
