import { Avatar, View } from "density-ui/react";

export default function AvatarExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Avatar alt="Maya Chen" fallback="MC" />
      <Avatar
        alt="Jordan Lee"
        fallback="JL"
        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80"
      />
    </View>
  );
}
