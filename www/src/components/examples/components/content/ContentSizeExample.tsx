import { Content, Skeleton, View } from "density-ui/react";

export default function ContentSizeExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Content size="2xs">
        <h3>2xs content</h3>
        <p>The smallest prose scale.</p>
        <Skeleton style={{ width: "100%" }} />
      </Content>
      <Content size="xs">
        <h3>xs content</h3>
        <p>A compact prose scale.</p>
        <Skeleton style={{ width: "100%" }} />
      </Content>
      <Content size="sm">
        <h3>Small content</h3>
        <p>A small prose scale.</p>
        <Skeleton style={{ width: "100%" }} />
      </Content>
      <Content size="md">
        <h3>Medium content</h3>
        <p>The default prose scale.</p>
        <Skeleton style={{ width: "100%" }} />
      </Content>
      <Content size="lg">
        <h3>Large content</h3>
        <p>A large prose scale.</p>
        <Skeleton style={{ width: "100%" }} />
      </Content>
      <Content size="xl">
        <h3>xl content</h3>
        <p>An extra-large prose scale.</p>
        <Skeleton style={{ width: "100%" }} />
      </Content>
      <Content size="2xl">
        <h3>2xl content</h3>
        <p>A two-times large prose scale.</p>
        <Skeleton style={{ width: "100%" }} />
      </Content>
      <Content size="3xl">
        <h3>3xl content</h3>
        <p>A three-times large prose scale.</p>
        <Skeleton style={{ width: "100%" }} />
      </Content>
    </View>
  );
}
