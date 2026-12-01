import { Skeleton, View } from "density-ui/react";

export default function ViewCatalogExample() {
  return (
    <View padding="md" data-dn-border="border" style={{ width: "10rem" }}>
      <Skeleton />
      <Skeleton />
    </View>
  );
}
