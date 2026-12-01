import { Button, Heading, Skeleton, View } from "density-ui/react";

export default function ViewScopeExample() {
  return (
    <View padding="md" border="border" depth={0} emphasis="primary" size="lg">
      <Heading
        padding="none"
        title={<code>emphasis="primary", size="lg"</code>}
      />
      <Button type="button">Inherited lg primary button</Button>
      <Button type="button" appearance="ghost" emphasis="secondary" size="xs">
        Explicit xs secondary ghost override
      </Button>
      <Skeleton style={{ width: "100%" }} />
    </View>
  );
}
