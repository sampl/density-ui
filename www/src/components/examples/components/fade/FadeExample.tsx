import { Fade, Text } from "density-ui/react";

// cspell:ignore amet adipiscing elit eiusmod tempor incididunt labore dolore aliqua
export default function FadeExample() {
  return (
    <div
      style={{
        alignContent: "center",
        display: "grid",
        height: "10rem",
        marginInline: "auto",
        overflow: "hidden",
        position: "relative",
        width: "min(100%, 12rem)",
      }}
    >
      <Text as="p" emphasis="primary" style={{ margin: 0 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>
      <Fade depth={0} style={{ "--dn-fade-size": "70%" }} />
    </div>
  );
}
