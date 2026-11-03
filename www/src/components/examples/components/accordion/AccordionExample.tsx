import { useState } from "react";
import { Accordion, Skeleton, View } from "density-ui/react";

export default function AccordionExample() {
  const [expandedItems, setExpandedItems] = useState(["overview"]);

  return (
    <View align="start" gap="md" padding={false} style={{ maxWidth: "500px" }}>
      <Accordion
        value={expandedItems}
        onValueChange={setExpandedItems}
        items={[
          {
            id: "overview",
            label: "Overview",
            content: <Skeleton style={{ width: "70%" }} />,
          },
          {
            id: "activity",
            label: "Activity",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
    </View>
  );
}
