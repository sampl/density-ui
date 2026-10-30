import { ChatInput, View } from "density-ui/react";

export default function ChatInputEmphasisExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <ChatInput
        aria-label="Primary composer"
        emphasis="primary"
        placeholder="Primary"
      />
      <ChatInput
        aria-label="Secondary composer"
        emphasis="secondary"
        placeholder="Secondary"
      />
      <ChatInput
        aria-label="Outline composer"
        emphasis="outline"
        placeholder="Outline"
      />
      <ChatInput
        aria-label="Ghost composer"
        emphasis="ghost-primary"
        placeholder="Ghost"
      />
      <ChatInput
        aria-label="Ghost secondary composer"
        emphasis="ghost-secondary"
        placeholder="Ghost secondary"
      />
      <ChatInput
        aria-label="Ghost tertiary composer"
        emphasis="ghost-tertiary"
        placeholder="Ghost tertiary"
      />
    </View>
  );
}
