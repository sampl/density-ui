import { Tooltip, Text } from "density-ui/react";

export default function TooltipExample() {
  return (
    <Tooltip trigger={<Text>Hover over me</Text>} content="I'm a tooltip!" />
  );
}
