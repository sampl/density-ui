import { View } from "density-ui/react";

export default function ViewEmptyExample() {
  return (
    <View
      empty
      emptyState={{
        title: "No employees",
        subtitle: "Your employee list is empty.",
      }}
    >
      Employee list
    </View>
  );
}
