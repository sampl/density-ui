import { PreviewCard, Skeleton, View, Label } from "density-ui/react";

export default function PreviewCardPaddingExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <PreviewCard padding={false} trigger={<Label>None</Label>}>
        <Skeleton style={{ width: "10rem" }} />
      </PreviewCard>
      <PreviewCard
        trigger={<Label>Padding enabled</Label>}
        title="Padding enabled"
        subtitle="Preview card content with padding."
      >
        <Skeleton style={{ width: "10rem" }} />
      </PreviewCard>
    </View>
  );
}
