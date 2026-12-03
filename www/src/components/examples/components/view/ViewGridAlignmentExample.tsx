import { Text, View } from "density-ui/react";

export default function ViewGridAlignmentExample() {
  return (
    <View gap="lg" padding="md">
      <View>
        <Text>Distribute grid tracks</Text>
        <View
          alignContent="between"
          border="border"
          columns={2}
          layout="grid"
          padding="md"
          style={{ height: "10rem" }}
        >
          {["Plan", "Design", "Build", "Ship"].map((label) => (
            <View depth={1} key={label} padding="sm">
              <Text>{label}</Text>
            </View>
          ))}
        </View>
      </View>
      <View>
        <Text>Center items within their tracks</Text>
        <View
          border="border"
          columns={2}
          justifyItems="center"
          layout="grid"
          padding="md"
        >
          {["Plan", "Design", "Build", "Ship"].map((label) => (
            <View depth={1} key={label} padding="sm" width="auto">
              <Text>{label}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
