import { Button, PreviewCard, Skeleton, View } from "density-ui/react";

export default function PreviewCardExample() {
  return (
    <PreviewCard
      trigger={<Button>Preview Density</Button>}
      title="Density"
      subtitle="A quiet, durable interface system for focused product work."
    >
      <View padding={false} style={{ marginTop: "0.5rem", width: "16rem" }}>
        <Skeleton style={{ width: "5rem" }} />
        <Skeleton style={{ width: "100%" }} />
      </View>
    </PreviewCard>
  );
}
