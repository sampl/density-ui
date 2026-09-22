import { Badge, Button, Indicator, View } from "density-base-ui";

export default function IndicatorCompositionExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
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
