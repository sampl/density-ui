import { Skeleton, View } from "density-base-ui";

export default function ViewPaddingExample() {
  return (
    <View>
      <View data-dn-border="border" padding={false}>
        <Skeleton />
      </View>
      <View data-dn-border="border">
        <Skeleton />
      </View>
    </View>
  );
}
