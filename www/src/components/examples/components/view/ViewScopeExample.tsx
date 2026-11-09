import { Button, Skeleton, View } from "density-ui/react";

export default function ViewScopeExample() {
  return (
    <View border="none" depth={0} emphasis="primary" size="lg">
      <Button type="button">Inherited primary button</Button>
      <Button type="button" emphasis="ghost-primary" size="xs">
        Explicit xs ghost-primary override
      </Button>
      <Skeleton style={{ width: "100%" }} />
    </View>
  );
}
