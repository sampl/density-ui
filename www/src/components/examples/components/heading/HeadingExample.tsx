import { Heading, View } from "density-ui/react";

export default function HeadingExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Heading
        title="Weekly visitors"
        subtitle="Compared with the previous seven days"
      />
    </View>
  );
}
