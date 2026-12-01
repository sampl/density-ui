import { useState } from "react";
import { Accordion, Skeleton, View } from "density-ui/react";

export default function AccordionPaddingExample() {
  const [unpaddedItems, setUnpaddedItems] = useState(["unpadded"]);
  const [paddedItems, setPaddedItems] = useState(["padded"]);

  const [smallItems, setSmallItems] = useState(["small"]);
  const [largeItems, setLargeItems] = useState(["large"]);

  return (
    <View align="start" gap="md" padding="none" style={{ maxWidth: "500px" }}>
      <Accordion
        value={unpaddedItems}
        onValueChange={setUnpaddedItems}
        padding="none"
        items={[
          {
            id: "unpadded",
            label: "None padding",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
      <Accordion
        value={smallItems}
        onValueChange={setSmallItems}
        padding="sm"
        items={[
          {
            id: "small",
            label: "Small padding",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
      <Accordion
        value={paddedItems}
        onValueChange={setPaddedItems}
        padding="md"
        items={[
          {
            id: "padded",
            label: "Medium padding",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
      <Accordion
        value={largeItems}
        onValueChange={setLargeItems}
        padding="lg"
        items={[
          {
            id: "large",
            label: "Large padding",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
    </View>
  );
}
