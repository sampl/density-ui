import { Progress, View } from "density-base-ui";
export default function ProgressValueExample() {
  return (
    <View gap="xl" layout="grid" padding={false} style={{ width: "100%" }}>
      <Progress label="Determinate" showValue value={64} />
      <Progress label="Indeterminate" value={null} />
    </View>
  );
}
