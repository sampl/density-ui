import { ChatInput, View } from "density-ui/react";

export default function ChatInputPaddingExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ChatInput
        aria-label="No padding composer"
        padding={false}
        placeholder="No padding"
      />
      <ChatInput
        aria-label="Default padding composer"
        padding
        placeholder="Default padding"
      />
    </View>
  );
}
