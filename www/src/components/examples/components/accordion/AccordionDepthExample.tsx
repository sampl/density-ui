import { useState } from "react";
import { densityDepths, type DensityDepth } from "density-ui/core";
import { Accordion, Skeleton, View } from "density-ui/react";

function DepthAccordion({ depth }: { depth: DensityDepth }) {
  const id = String(depth);
  const [value, setValue] = useState([id]);

  return (
    <Accordion
      value={value}
      onValueChange={setValue}
      headerDepth={depth}
      panelDepth={depth}
      items={[
        {
          id,
          label: `Depth ${depth}`,
          content: <Skeleton style={{ width: "70%" }} />,
        },
      ]}
    />
  );
}

export default function AccordionDepthExample() {
  return (
    <View align="start" gap="md" padding="none" style={{ maxWidth: "500px" }}>
      {densityDepths.map((depth) => (
        <DepthAccordion key={depth} depth={depth} />
      ))}
    </View>
  );
}
