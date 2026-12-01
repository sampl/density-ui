import { ChatMessage, View } from "density-ui/react";

export default function ChatMessagePaddingExample() {
  return (
    <View padding="none">
      <ChatMessage author="user" padding="none">
        None padding
      </ChatMessage>
      <ChatMessage author="user" padding="sm">
        Small padding
      </ChatMessage>
      <ChatMessage author="user" padding="md">
        Medium padding
      </ChatMessage>
      <ChatMessage author="user" padding="lg">
        Large padding
      </ChatMessage>
    </View>
  );
}
