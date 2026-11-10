import { Button, ChatMessage } from "density-ui/react";
import { Copy, RefreshCw } from "lucide-react";

export default function ChatMessageExample() {
  return (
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
      I found three relevant results.
    </ChatMessage>
  );
}
