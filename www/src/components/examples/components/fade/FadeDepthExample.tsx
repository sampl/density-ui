import type * as React from "react";
import { Fade, Label, View } from "density-ui/react";

// cspell:ignore amet adipiscing elit eiusmod tempor incididunt labore dolore aliqua
function FadePreview({
  depth,
}: {
  depth: React.ComponentProps<typeof Fade>["depth"];
}) {
  return (
    <View
      depth={depth}
      style={{
        alignItems: "center",
        display: "flex",
        justifyContent: "center",
        minHeight: "4rem",
        overflow: "hidden",
        position: "relative",
        width: "min(100%, 12rem)",
      }}
    >
      <Label as="p" emphasis="primary" style={{ margin: 0 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Label>
      <Fade depth={depth} style={{ "--dn-fade-size": "70%" }} />
    </View>
  );
}

export default function FadeDepthExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <FadePreview depth="1" />
      <FadePreview depth="2" />
      <FadePreview depth="3" />
      <FadePreview depth="4" />
      <FadePreview depth="5" />
      <FadePreview depth="6" />
      <FadePreview depth="7" />
    </View>
  );
}
