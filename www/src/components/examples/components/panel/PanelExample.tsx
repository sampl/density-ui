import { Panel, Skeleton } from "density-ui/react";

export default function PanelExample() {
  return (
    <Panel aria-label="Project summary" border="border" depth={1} size="lg">
      <Skeleton style={{ width: "100%" }} />
    </Panel>
  );
}
