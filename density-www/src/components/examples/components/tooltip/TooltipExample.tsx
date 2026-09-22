import { Tooltip, Label } from "density-base-ui";

export default function TooltipExample() {
  return (
    <Tooltip trigger={<Label>Hover over me</Label>} content="I'm a tooltip!" />
  );
}
