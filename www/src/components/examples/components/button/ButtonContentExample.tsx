import { Button, Indicator, View } from "density-ui/react";
import { Download } from "lucide-react";

export default function ButtonContentExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <Button type="button">
        <Download aria-hidden="true" size={16} strokeWidth={1.75} />
        Download report
      </Button>
      <Button type="button" emphasis="secondary">
        <Indicator />
        Syncing
      </Button>
    </View>
  );
}
