import { Tooltip, Label } from "density-ui/react";

export default function TooltipExample() {
  return (
    <Tooltip trigger={<Label>Hover over me</Label>} content="I'm a tooltip!" />
  );
}
