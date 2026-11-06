import { Button, View } from "density-ui/react";

export default function ButtonChevronExample() {
  return (
    <View orientation="horizontal" wrap>
      <Button showChevron={false}>No chevron (default)</Button>
      <Button showChevron>With chevron</Button>
    </View>
  );
}
