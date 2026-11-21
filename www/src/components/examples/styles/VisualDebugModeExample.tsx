import { Button, Heading, View } from "density-ui/react";

export default function VisualDebugModeExample() {
  return (
    <View
      align="center"
      gap="3xl"
      padding={false}
      style={{ textAlign: "center" }}
    >
      <Heading
        title={<h3>Click the binoculars above to toggle debug mode</h3>}
        padding={false}
      />
      <Button>Test</Button>
    </View>
  );
}
