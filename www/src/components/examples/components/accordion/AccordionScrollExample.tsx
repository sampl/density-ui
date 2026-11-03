import { useState } from "react";
import { Accordion, Skeleton, View } from "density-ui/react";

function ScrollingPanelContent() {
  return (
    <View gap="md" padding={false}>
      <Skeleton />
      <Skeleton style={{ width: "80%" }} />
      <Skeleton style={{ width: "90%" }} />
      <Skeleton />
      <Skeleton style={{ width: "70%" }} />
      <Skeleton style={{ width: "90%" }} />
      <Skeleton style={{ width: "80%" }} />
    </View>
  );
}

export default function AccordionScrollExample() {
  const [expandedItems, setExpandedItems] = useState(["changes", "history"]);

  return (
    <View
      align="start"
      gap="md"
      padding={false}
      style={{ height: "16rem", maxWidth: "500px" }}
    >
      <Accordion
        value={expandedItems}
        onValueChange={setExpandedItems}
        fill
        size="sm"
        items={[
          {
            id: "changes",
            label: "Changes",
            chevronPosition: "end",
            scroll: true,
            content: <ScrollingPanelContent />,
          },
          {
            id: "history",
            label: "History",
            chevronPosition: "end",
            scroll: true,
            content: <ScrollingPanelContent />,
          },
        ]}
      />
    </View>
  );
}
