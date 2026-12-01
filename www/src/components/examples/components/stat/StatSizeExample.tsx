import { Stat, View } from "density-ui/react";
export default function StatSizeExample() {
  return (
    <View padding="md">
      <Stat label="2xs" value="128" size="2xs" />
      <Stat label="xs" value="128" size="xs" />
      <Stat label="sm" value="128" size="sm" />
      <Stat label="md" value="128" size="md" />
      <Stat label="lg" value="128" size="lg" />
      <Stat label="xl" value="128" size="xl" />
      <Stat label="2xl" value="128" size="2xl" />
      <Stat label="3xl" value="128" size="3xl" />
    </View>
  );
}
