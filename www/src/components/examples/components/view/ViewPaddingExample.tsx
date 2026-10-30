import { Skeleton, View } from "density-ui/react";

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
