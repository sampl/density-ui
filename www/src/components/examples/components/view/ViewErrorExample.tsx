import { View } from "density-ui/react";

export default function ViewErrorExample() {
  return (
    <View
      error={{
        title: "Unable to load employees",
        subtitle: "Please try again in a moment.",
      }}
    >
      Employee list
    </View>
  );
}
