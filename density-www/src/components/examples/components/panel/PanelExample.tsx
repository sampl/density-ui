import { Panel, Skeleton } from "density-base-ui";

export default function PanelExample() {
  return (
    <Panel aria-label="Project summary" border="border" depth="2" size="lg">
      <Skeleton style={{ width: "100%" }} />
    </Panel>
  );
}
