import { Button, Panel, Skeleton } from "density-ui/react";

export default function PanelScopeExample() {
  return (
    <Panel emphasis="primary" size="lg">
      <Button type="button">Inherited primary button</Button>
      <Button type="button" emphasis="ghost-primary" size="xs">
        Explicit xs ghost-primary override
      </Button>
      <Skeleton style={{ width: "100%" }} />
    </Panel>
  );
}
