import { useState } from "react";
import { Accordion, View } from "density-ui/react";

export default function AccordionChevronPositionExample() {
  const [noChevronItems, setNoChevronItems] = useState(["none"]);
  const [startChevronItems, setStartChevronItems] = useState(["start"]);
  const [endChevronItems, setEndChevronItems] = useState(["end"]);

  return (
    <View align="start" gap="md" style={{ width: "min(100%, 32rem)" }}>
      <Accordion
        value={noChevronItems}
        onValueChange={setNoChevronItems}
        items={[
          {
            id: "none",
            label: "No chevron (default)",
            content: "This item does not render a disclosure chevron.",
          },
        ]}
      />
      <Accordion
        value={startChevronItems}
        onValueChange={setStartChevronItems}
        items={[
          {
            id: "start",
            label: "Start chevron",
            chevronPosition: "start",
            content:
              "This item renders its disclosure chevron before the label.",
          },
        ]}
      />
      <Accordion
        value={endChevronItems}
        onValueChange={setEndChevronItems}
        items={[
          {
            id: "end",
            label: "End chevron",
            chevronPosition: "end",
            content:
              "This item renders its disclosure chevron after the label.",
          },
        ]}
      />
    </View>
  );
}
