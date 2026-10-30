import { useState } from "react";
import { Accordion, View, Label } from "density-ui/react";

export default function AccordionSizeExample() {
  const [smallItems, setSmallItems] = useState(["sm"]);
  const [mediumItems, setMediumItems] = useState(["md"]);
  const [largeItems, setLargeItems] = useState(["lg"]);

  return (
    <View align="start" gap="md" padding={false} style={{ maxWidth: "500px" }}>
      <Accordion
        value={smallItems}
        onValueChange={setSmallItems}
        size="sm"
        items={[
          {
            id: "sm",
            label: "Small",
            content: (
              <Label as="div" emphasis="secondary">
                Compact disclosure.
              </Label>
            ),
          },
        ]}
      />
      <Accordion
        value={mediumItems}
        onValueChange={setMediumItems}
        size="md"
        items={[
          {
            id: "md",
            label: "Medium",
            content: (
              <Label as="div" emphasis="secondary">
                Default disclosure.
              </Label>
            ),
          },
        ]}
      />
      <Accordion
        value={largeItems}
        onValueChange={setLargeItems}
        size="lg"
        items={[
          {
            id: "lg",
            label: "Large",
            content: (
              <Label as="div" emphasis="secondary">
                Roomier disclosure.
              </Label>
            ),
          },
        ]}
      />
    </View>
  );
}
