import { useState } from "react";
import { Accordion, Skeleton, View } from "density-ui/react";
import { FileText } from "lucide-react";

export default function AccordionChevronPositionExample() {
  const [noChevronItems, setNoChevronItems] = useState(["none"]);
  const [startChevronItems, setStartChevronItems] = useState(["start"]);
  const [endChevronItems, setEndChevronItems] = useState([
    "end",
    "end-with-icon",
  ]);

  return (
    <View
      padding="md"
      align="start"
      gap="md"
      style={{ width: "min(100%, 32rem)" }}
    >
      <Accordion
        value={noChevronItems}
        onValueChange={setNoChevronItems}
        items={[
          {
            id: "none",
            label: "No chevron (default)",
            content: <Skeleton style={{ width: "70%" }} />,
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
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
      <Accordion
        value={endChevronItems}
        onValueChange={setEndChevronItems}
        items={[
          {
            id: "end",
            label: "End chevron without leading icon",
            chevronPosition: "end",
            content: <Skeleton style={{ width: "70%" }} />,
          },
          {
            id: "end-with-icon",
            label: "End chevron with leading icon",
            childrenStart: <FileText aria-hidden="true" size={16} />,
            chevronPosition: "end",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
    </View>
  );
}
