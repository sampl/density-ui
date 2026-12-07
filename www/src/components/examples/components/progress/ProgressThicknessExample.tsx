import { Progress, View } from "density-ui/react";

export default function ProgressThicknessExample() {
  return (
    <View padding="md" gap="xl" style={{ width: "100%" }}>
      {(["sm", "md", "lg"] as const).map((thickness) => (
        <Progress
          key={thickness}
          label={thickness}
          thickness={thickness}
          value={64}
        />
      ))}
    </View>
  );
}
