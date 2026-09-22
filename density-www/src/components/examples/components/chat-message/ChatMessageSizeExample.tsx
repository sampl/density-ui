import { ChatMessage, View } from "density-base-ui";

export default function ChatMessageSizeExample() {
  return (
    <View>
      <ChatMessage author="agent" size="sm">
        Small message
      </ChatMessage>
      <ChatMessage author="agent" size="md">
        Medium message
      </ChatMessage>
    </View>
  );
}
