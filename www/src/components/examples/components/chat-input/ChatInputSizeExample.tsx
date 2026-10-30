import { ChatInput, View } from "density-ui/react";

export default function ChatInputSizeExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ChatInput aria-label="2xs composer" size="2xs" placeholder="2xs" />
      <ChatInput aria-label="xs composer" size="xs" placeholder="xs" />
      <ChatInput aria-label="Small composer" size="sm" placeholder="Small" />
      <ChatInput aria-label="Medium composer" size="md" placeholder="Medium" />
      <ChatInput aria-label="Large composer" size="lg" placeholder="Large" />
      <ChatInput aria-label="xl composer" size="xl" placeholder="xl" />
      <ChatInput aria-label="2xl composer" size="2xl" placeholder="2xl" />
      <ChatInput aria-label="3xl composer" size="3xl" placeholder="3xl" />
    </View>
  );
}
