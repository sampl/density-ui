import { PreviewCard, Skeleton, View, Text } from "density-ui/react";

export default function PreviewCardPaddingExample() {
  return (
    <View orientation="horizontal" padding="none" wrap>
      <PreviewCard
        padding="none"
        trigger={<Text>None</Text>}
        title="None"
        subtitle="Preview card content with padding."
      >
        <Skeleton style={{ width: "10rem" }} />
      </PreviewCard>
      <PreviewCard
        padding="sm"
        trigger={<Text>Small</Text>}
        title="Small"
        subtitle="Preview card content with padding."
      >
        <Skeleton style={{ width: "10rem" }} />
      </PreviewCard>
      <PreviewCard
        padding="md"
        trigger={<Text>Medium</Text>}
        title="Medium"
        subtitle="Preview card content with padding."
      >
        <Skeleton style={{ width: "10rem" }} />
      </PreviewCard>
      <PreviewCard
        padding="lg"
        trigger={<Text>Large</Text>}
        title="Large"
        subtitle="Preview card content with padding."
      >
        <Skeleton style={{ width: "10rem" }} />
      </PreviewCard>
    </View>
  );
}
