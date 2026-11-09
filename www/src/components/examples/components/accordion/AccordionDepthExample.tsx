import { useState } from "react";
import { Accordion, Skeleton, View } from "density-ui/react";

export default function AccordionDepthExample() {
  const [depthOneItems, setDepthOneItems] = useState(["1"]);
  const [depthTwoItems, setDepthTwoItems] = useState(["2"]);
  const [depthThreeItems, setDepthThreeItems] = useState(["3"]);
  const [depthFourItems, setDepthFourItems] = useState(["4"]);
  const [depthFiveItems, setDepthFiveItems] = useState(["5"]);

  return (
    <View align="start" gap="md" padding={false} style={{ maxWidth: "500px" }}>
      <Accordion
        value={depthOneItems}
        onValueChange={setDepthOneItems}
        headerDepth={-2}
        panelDepth={-2}
        items={[
          {
            id: "1",
            label: "Depth -2",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
      <Accordion
        value={depthTwoItems}
        onValueChange={setDepthTwoItems}
        headerDepth={-1}
        panelDepth={-1}
        items={[
          {
            id: "2",
            label: "Depth -1",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
      <Accordion
        value={depthThreeItems}
        onValueChange={setDepthThreeItems}
        headerDepth={0}
        panelDepth={0}
        items={[
          {
            id: "3",
            label: "Depth 0",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
      <Accordion
        value={depthFourItems}
        onValueChange={setDepthFourItems}
        headerDepth={1}
        panelDepth={1}
        items={[
          {
            id: "4",
            label: "Depth 1",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
      <Accordion
        value={depthFiveItems}
        onValueChange={setDepthFiveItems}
        headerDepth={2}
        panelDepth={2}
        items={[
          {
            id: "5",
            label: "Depth 2",
            content: <Skeleton style={{ width: "70%" }} />,
          },
        ]}
      />
    </View>
  );
}
