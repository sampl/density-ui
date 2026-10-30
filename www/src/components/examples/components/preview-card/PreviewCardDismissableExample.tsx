import { Button, PreviewCard, Skeleton } from "density-ui/react";

export default function PreviewCardDismissableExample() {
  return (
    <PreviewCard
      dismissable
      onDismiss={() => undefined}
      trigger={<Button>Preview Density</Button>}
      title="Density"
    >
      <Skeleton style={{ height: "3rem", width: "12rem" }} />
    </PreviewCard>
  );
}
