import { Avatar, Badge, View } from "density-ui/react";
import { Star } from "lucide-react";

export default function AvatarStartContentExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <Avatar
        alt="Maya Chen, team lead"
        fallback="MC"
        size="3xl"
        childrenStart={
          <Badge
            role="img"
            aria-label="Team lead"
            size="2xs"
            childrenStart={<Star aria-hidden="true" strokeWidth={1.75} />}
          />
        }
      />
    </View>
  );
}
