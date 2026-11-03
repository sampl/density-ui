import type * as React from "react";
import { Fade, Label, View } from "density-ui/react";

// cspell:ignore amet adipiscing elit eiusmod tempor incididunt labore dolore aliqua
function FadePreview({
  direction,
}: {
  direction: React.ComponentProps<typeof Fade>["direction"];
}) {
  return (
    <div
      style={{
        alignItems: "center",
        display: "flex",
        justifyContent: "center",
        minHeight: "6rem",
        overflow: "hidden",
        position: "relative",
        width: "min(100%, 12rem)",
      }}
    >
      <Label as="p" emphasis="primary" style={{ margin: 0 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Label>
      <Fade
        depth="2"
        direction={direction}
        style={{ "--dn-fade-size": "70%" }}
      />
    </div>
  );
}

export default function FadeDirectionExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <FadePreview direction="fade-out-top" />
      <FadePreview direction="fade-out-right" />
      <FadePreview direction="fade-out-bottom" />
      <FadePreview direction="fade-out-left" />
    </View>
  );
}
