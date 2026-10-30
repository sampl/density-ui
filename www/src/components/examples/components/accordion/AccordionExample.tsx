import { useState } from "react";
import { Accordion, View, Label } from "density-ui/react";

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
            content: (
              <Label
                as="div"
                emphasis="secondary"
                size="md"
                style={{ padding: "0.5rem 0.75rem" }}
              >
                Review the project scope and current status.
              </Label>
            ),
          },
          {
            id: "activity",
            label: "Activity",
            content: (
              <Label
                as="div"
                emphasis="secondary"
                size="md"
                style={{ padding: "0.5rem 0.75rem" }}
              >
                Scan recent updates, comments, and handoffs.
              </Label>
            ),
          },
        ]}
      />
    </View>
  );
}
