import { Avatar, Text, View } from "density-ui/react";

export default function AvatarColorExample() {
  return (
    <View gap="lg" orientation="horizontal" padding={false} wrap>
      <View align="center" gap="xs" padding={false}>
        <Avatar alt="Maya Chen" fallback="MC" color="destructive" size="3xl" />
        <Text size="sm">Destructive</Text>
      </View>
      <View align="center" gap="xs" padding={false}>
        <Avatar alt="Jordan Lee" fallback="JL" color="warning" size="3xl" />
        <Text size="sm">Warning</Text>
      </View>
      <View align="center" gap="xs" padding={false}>
        <Avatar alt="Ada Lovelace" fallback="AL" color="success" size="3xl" />
        <Text size="sm">Success</Text>
      </View>
    </View>
  );
}
