import { Fade, Label } from "density-ui/react";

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
      <Label as="p" emphasis="primary" style={{ margin: 0 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Label>
      <Fade depth="2" style={{ "--dn-fade-size": "70%" }} />
    </div>
  );
}
