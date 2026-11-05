import { PreviewCard, Skeleton, View, Text } from "density-ui/react";

export default function PreviewCardPaddingExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <PreviewCard padding={false} trigger={<Text>None</Text>}>
        <Skeleton style={{ width: "10rem" }} />
      </PreviewCard>
      <PreviewCard
        trigger={<Text>Padding enabled</Text>}
        title="Padding enabled"
        subtitle="Preview card content with padding."
      >
        <Skeleton style={{ width: "10rem" }} />
      </PreviewCard>
    </View>
  );
}
