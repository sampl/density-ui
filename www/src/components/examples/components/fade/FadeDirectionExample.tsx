import type * as React from "react";
import { Fade, Skeleton, View } from "density-ui/react";

function FadePreview({
  children,
  direction,
}: {
  children: React.ReactNode;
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
      }}
    >
      {children}
      <Fade direction={direction} style={{ "--dn-fade-size": "2rem" }} />
    </div>
  );
}

export default function FadeDirectionExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <FadePreview direction="fade-out-top">
        <Skeleton />
      </FadePreview>
      <FadePreview direction="fade-out-right">
        <Skeleton />
      </FadePreview>
      <FadePreview direction="fade-out-bottom">
        <Skeleton />
      </FadePreview>
      <FadePreview direction="fade-out-left">
        <Skeleton />
      </FadePreview>
    </View>
  );
}
