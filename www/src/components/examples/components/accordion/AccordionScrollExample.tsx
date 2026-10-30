import { useState } from "react";
import { Accordion, View, Label } from "density-ui/react";

const changes = [
  "Add compact status controls",
  "Document responsive table behavior",
  "Refine keyboard navigation",
  "Update package exports",
  "Remove obsolete preview styles",
  "Tighten component examples",
  "Review release checklist",
];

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
            content: (
              <View gap="md" layout="grid" padding={false}>
                {changes.map((change) => (
                  <Label key={change}>{change}</Label>
                ))}
              </View>
            ),
          },
          {
            id: "history",
            label: "History",
            chevronPosition: "end",
            scroll: true,
            content: (
              <View gap="md" layout="grid" padding={false}>
                {changes.map((change) => (
                  <Label key={change}>{change}</Label>
                ))}
              </View>
            ),
          },
        ]}
      />
    </View>
  );
}
