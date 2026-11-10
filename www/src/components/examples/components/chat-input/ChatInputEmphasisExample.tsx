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
        appearance="outline"
        emphasis="primary"
        placeholder="Outline"
      />
      <ChatInput
        aria-label="Ghost composer"
        appearance="ghost"
        emphasis="primary"
        placeholder="Ghost"
      />
      <ChatInput
        aria-label="Ghost secondary composer"
        appearance="ghost"
        emphasis="secondary"
        placeholder="Ghost secondary"
      />
      <ChatInput
        aria-label="Ghost tertiary composer"
        appearance="ghost"
        emphasis="tertiary"
        placeholder="Ghost tertiary with a primary filled send button"
        submitAppearance="filled"
        submitEmphasis="primary"
      />
    </View>
  );
}
