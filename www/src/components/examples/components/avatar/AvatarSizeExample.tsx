import { Avatar, View } from "density-ui/react";

export default function AvatarSizeExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Avatar alt="2xs avatar" fallback="2" size="2xs" />
      <Avatar alt="extra small avatar" fallback="xs" size="xs" />
      <Avatar alt="small avatar" fallback="s" size="sm" />
      <Avatar alt="medium avatar" fallback="m" size="md" />
      <Avatar alt="large avatar" fallback="l" size="lg" />
      <Avatar alt="extra large avatar" fallback="xl" size="xl" />
      <Avatar alt="2xl avatar" fallback="2x" size="2xl" />
      <Avatar alt="3xl avatar" fallback="3x" size="3xl" />
    </View>
  );
}
