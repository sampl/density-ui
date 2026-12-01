import { Stat, View } from "density-ui/react";

export default function StatVerticalSizeExample() {
  return (
    <View padding="md">
      <Stat label="Requests" orientation="vertical" size="2xs" value="128" />
      <Stat label="Requests" orientation="vertical" size="xs" value="128" />
      <Stat label="Requests" orientation="vertical" size="sm" value="128" />
      <Stat label="Requests" orientation="vertical" size="md" value="128" />
      <Stat label="Requests" orientation="vertical" size="lg" value="128" />
      <Stat label="Requests" orientation="vertical" size="xl" value="128" />
      <Stat label="Requests" orientation="vertical" size="2xl" value="128" />
      <Stat label="Requests" orientation="vertical" size="3xl" value="128" />
    </View>
  );
}
