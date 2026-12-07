import { Avatar, View } from "density-ui/react";

export default function AvatarSizeExample() {
  return (
    <View orientation="horizontal" padding="none" wrap>
      <Avatar alt="5xs avatar" fallback="S" size="5xs" />
      <Avatar alt="4xs avatar" fallback="S" size="4xs" />
      <Avatar alt="3xs avatar" fallback="S" size="3xs" />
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
