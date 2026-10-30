import { Progress, View } from "density-ui/react";
export default function ProgressEmphasisExample() {
  return (
    <View gap="xl" layout="grid" padding={false} style={{ width: "100%" }}>
      <Progress emphasis="primary" label="Primary" value={64} />
      <Progress emphasis="secondary" label="Secondary" value={64} />
      <Progress emphasis="outline" label="Outline" value={64} />
      <Progress emphasis="ghost-primary" label="Ghost primary" value={64} />
    </View>
  );
}
