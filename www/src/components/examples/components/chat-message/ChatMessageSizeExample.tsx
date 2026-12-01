import { ChatMessage, View } from "density-ui/react";

export default function ChatMessageSizeExample() {
  return (
    <View padding="md">
      <ChatMessage author="agent" size="sm">
        Small message
      </ChatMessage>
      <ChatMessage author="agent" size="md">
        Medium message
      </ChatMessage>
    </View>
  );
}
