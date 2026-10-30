import { Badge, Indicator, View } from "density-ui/react";
import { Check } from "lucide-react";

export default function BadgeContentExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <Badge>
        <Check aria-hidden="true" size={14} strokeWidth={1.75} />
        Complete
      </Badge>
      <Badge emphasis="outline">
        <Indicator />
        Live
      </Badge>
    </View>
  );
}
