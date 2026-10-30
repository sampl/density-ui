import { Content, Skeleton, View } from "density-ui/react";

export default function ContentEmphasisExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Content emphasis="primary">
        <h3>Primary content</h3>
        <p>Primary emphasis keeps the main message readable.</p>
        <Skeleton style={{ height: "5rem", width: "100%" }} />
      </Content>
      <Content emphasis="secondary">
        <h3>Secondary content</h3>
        <p>Secondary emphasis supports supporting details.</p>
        <Skeleton style={{ height: "5rem", width: "100%" }} />
      </Content>
    </View>
  );
}
