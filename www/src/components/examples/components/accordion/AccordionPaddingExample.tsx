import { useState } from "react";
import { Accordion, Skeleton, View } from "density-ui/react";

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
            content: <Skeleton style={{ width: "70%" }} />,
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
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
    </View>
  );
}
