import { List, Text, View } from "density-ui/react";

export default function ViewHoverVisibilityExample() {
  return (
    <List
      items={[
        {
          id: "release",
          title: "Release notes",
          childrenEnd: (
            <View hoverVisibility="hover" padding={false}>
              <Text>View details</Text>
            </View>
          ),
        },
      ]}
    />
  );
}
