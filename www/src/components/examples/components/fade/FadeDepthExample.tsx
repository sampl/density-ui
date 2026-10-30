import type * as React from "react";
import { Fade, Skeleton, View } from "density-ui/react";

function FadePreview({
  children,
  depth,
}: {
  children: React.ReactNode;
  depth: React.ComponentProps<typeof Fade>["depth"];
}) {
  return (
    <div
      style={{
        alignItems: "center",
        display: "flex",
        justifyContent: "center",
        minHeight: "4rem",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {children}
      <Fade depth={depth} style={{ "--dn-fade-size": "2rem" }} />
    </div>
  );
}

export default function FadeDepthExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <FadePreview depth="1">
        <Skeleton />
      </FadePreview>
      <FadePreview depth="2">
        <Skeleton />
      </FadePreview>
      <FadePreview depth="3">
        <Skeleton />
      </FadePreview>
      <FadePreview depth="4">
        <Skeleton />
      </FadePreview>
      <FadePreview depth="5">
        <Skeleton />
      </FadePreview>
      <FadePreview depth="6">
        <Skeleton />
      </FadePreview>
      <FadePreview depth="7">
        <Skeleton />
      </FadePreview>
    </View>
  );
}
