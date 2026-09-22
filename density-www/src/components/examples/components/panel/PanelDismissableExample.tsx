import { Panel, Skeleton } from "density-base-ui";

export default function PanelDismissableExample() {
  return (
    <Panel
      aria-label="Dismissable project summary"
      border="border"
      depth="2"
      dismissable
      onDismiss={() => undefined}
    >
      <Skeleton style={{ width: "12rem" }} />
    </Panel>
  );
}
