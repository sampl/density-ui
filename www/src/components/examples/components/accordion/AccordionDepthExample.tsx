import { useState } from "react";
import { Accordion, View, Label } from "density-ui/react";

export default function AccordionDepthExample() {
  const [depthOneItems, setDepthOneItems] = useState(["1"]);
  const [depthTwoItems, setDepthTwoItems] = useState(["2"]);
  const [depthThreeItems, setDepthThreeItems] = useState(["3"]);
  const [depthFourItems, setDepthFourItems] = useState(["4"]);

  return (
    <View align="start" gap="md" padding={false} style={{ maxWidth: "500px" }}>
      <Accordion
        value={depthOneItems}
        onValueChange={setDepthOneItems}
        headerDepth="1"
        panelDepth="1"
        items={[
          {
            id: "1",
            label: "Depth 1",
            content: (
              <Label as="div" size="md" style={{ padding: "0.375rem 0.75rem" }}>
                Accordion panel at depth 1.
              </Label>
            ),
          },
        ]}
      />
      <Accordion
        value={depthTwoItems}
        onValueChange={setDepthTwoItems}
        headerDepth="2"
        panelDepth="2"
        items={[
          {
            id: "2",
            label: "Depth 2",
            content: (
              <Label as="div" size="md" style={{ padding: "0.375rem 0.75rem" }}>
                Accordion panel at depth 2.
              </Label>
            ),
          },
        ]}
      />
      <Accordion
        value={depthThreeItems}
        onValueChange={setDepthThreeItems}
        headerDepth="3"
        panelDepth="3"
        items={[
          {
            id: "3",
            label: "Depth 3",
            content: (
              <Label as="div" size="md" style={{ padding: "0.375rem 0.75rem" }}>
                Accordion panel at depth 3.
              </Label>
            ),
          },
        ]}
      />
      <Accordion
        value={depthFourItems}
        onValueChange={setDepthFourItems}
        headerDepth="4"
        panelDepth="4"
        items={[
          {
            id: "4",
            label: "Depth 4",
            content: (
              <Label as="div" size="md" style={{ padding: "0.375rem 0.75rem" }}>
                Accordion panel at depth 4.
              </Label>
            ),
          },
        ]}
      />
    </View>
  );
}
