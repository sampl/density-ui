import { Badge, View } from "density-ui/react";
import { ArrowRight, Check } from "lucide-react";

export default function BadgeContentExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <Badge childrenStart={<Check aria-hidden="true" strokeWidth={1.75} />}>
        Leading icon
      </Badge>
      <Badge childrenEnd={<ArrowRight aria-hidden="true" strokeWidth={1.75} />}>
        Trailing icon
      </Badge>
      <Badge
        childrenStart={<Check aria-hidden="true" strokeWidth={1.75} />}
        childrenEnd={<ArrowRight aria-hidden="true" strokeWidth={1.75} />}
      >
        Both icons
      </Badge>
      <Badge>Text only</Badge>
    </View>
  );
}
