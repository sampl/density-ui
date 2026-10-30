import { Progress, View } from "density-ui/react";
export default function ProgressSizeExample() {
  return (
    <View gap="xl" layout="grid" padding={false} style={{ width: "100%" }}>
      <Progress label="2xs" size="2xs" value={64} />
      <Progress label="xs" size="xs" value={64} />
      <Progress label="sm" size="sm" value={64} />
      <Progress label="md" size="md" value={64} />
      <Progress label="lg" size="lg" value={64} />
      <Progress label="xl" size="xl" value={64} />
      <Progress label="2xl" size="2xl" value={64} />
      <Progress label="3xl" size="3xl" value={64} />
    </View>
  );
}
