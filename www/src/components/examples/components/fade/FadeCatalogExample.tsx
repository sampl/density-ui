import { Fade, Text } from "density-ui/react";

// cspell:ignore amet adipiscing elit eiusmod tempor incididunt labore dolore aliqua
export default function FadeCatalogExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        height: "5rem",
        overflow: "hidden",
        position: "relative",
        width: "12rem",
        maxWidth: "100%",
      }}
    >
      <Text as="p" emphasis="primary" style={{ margin: 0 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>
      <Fade depth="2" style={{ "--dn-fade-size": "70%" }} />
    </div>
  );
}
