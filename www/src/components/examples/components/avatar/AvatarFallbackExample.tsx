import { Avatar, View } from "density-ui/react";
export default function AvatarFallbackExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false} wrap>
      <Avatar alt="Ada" fallback="AL" />
      <Avatar alt="Grace" fallback="GH" src="/missing-avatar.png" delay={500} />
    </View>
  );
}
