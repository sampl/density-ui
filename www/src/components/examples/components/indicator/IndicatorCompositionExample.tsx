import { Badge, Button, Indicator, View } from "density-ui/react";

export default function IndicatorCompositionExample() {
  return (
    <View align="center" orientation="horizontal" padding="none" wrap>
      <Button type="button">
        <Indicator />
        Syncing
      </Button>
      <Badge>
        <Indicator />
        Online
      </Badge>
    </View>
  );
}
