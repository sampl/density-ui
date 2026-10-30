import { ChatMessage, View } from "density-ui/react";

export default function ChatMessagePaddingExample() {
  return (
    <View padding={false}>
      <ChatMessage author="user" padding={false}>
        No padding
      </ChatMessage>
      <ChatMessage author="user" padding>
        Default padding
      </ChatMessage>
    </View>
  );
}
