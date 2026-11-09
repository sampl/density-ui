import { View } from "density-ui/react";

export default function ComposedCardExample() {
  return (
    <View align="start" padding={false}>
      <div data-dn-depth="1">
        <span data-dn-size="md" style={{ display: "block" }}>
          Composed surface
        </span>
        <span
          data-dn-emphasis="secondary"

          data-dn-size="sm"
        >
          A compact surface for cards, popovers, and dropdowns.
        </span>
      </div>
    </View>
  );
}
