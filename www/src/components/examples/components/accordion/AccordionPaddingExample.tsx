import { useState } from "react";
import { Accordion, View, Label } from "density-ui/react";

export default function AccordionPaddingExample() {
  const [unpaddedItems, setUnpaddedItems] = useState(["unpadded"]);
  const [paddedItems, setPaddedItems] = useState(["padded"]);

  return (
    <View align="start" gap="md" padding={false} style={{ maxWidth: "500px" }}>
      <Accordion
        value={unpaddedItems}
        onValueChange={setUnpaddedItems}
        headerPadding={false}
        panelPadding={false}
        items={[
          {
            id: "unpadded",
            label: "No padding",
            content: (
              <Label as="div" emphasis="secondary">
                Flush disclosure content.
              </Label>
            ),
          },
        ]}
      />
      <Accordion
        value={paddedItems}
        onValueChange={setPaddedItems}
        headerPadding
        panelPadding
        items={[
          {
            id: "padded",
            label: "Default padding",
            content: (
              <Label as="div" emphasis="secondary">
                Default-sized disclosure content.
              </Label>
            ),
          },
        ]}
      />
    </View>
  );
}
