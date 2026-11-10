import { Button, ChatMessage, View } from "density-ui/react";
import { Copy, RefreshCw } from "lucide-react";

export default function ChatMessageAuthorExample() {
  return (
    <View gap="3xl" padding={false}>
      <ChatMessage
        actions={
          <>
            <Button
              aria-label="Copy response"
              appearance="ghost"
              emphasis="primary"
              size="xs"
            >
              <Copy aria-hidden="true" size={14} />
            </Button>
            <Button
              aria-label="Refresh response"
              appearance="ghost"
              emphasis="primary"
              size="xs"
            >
              <RefreshCw aria-hidden="true" size={14} />
            </Button>
          </>
        }
        author="agent"
        time="Just now"
      >
        Agent messages align to the start.
      </ChatMessage>
      <ChatMessage author="user">User messages align to the end.</ChatMessage>
    </View>
  );
}
