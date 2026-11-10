import { Button, ChatInput } from "density-ui/react";
import { Mic, Plus } from "lucide-react";

export default function ChatInputCatalogExample() {
  return (
    <ChatInput
      aria-label="Message"
      defaultValue="Draft a launch checklist"
      childrenStart={
        <Button
          aria-label="Add attachment"
          appearance="ghost"
          emphasis="primary"
          size="sm"
          square
          type="button"
        >
          <Plus aria-hidden="true" size={16} strokeWidth={1.75} />
        </Button>
      }
      childrenEnd={
        <Button
          aria-label="Start voice input"
          appearance="ghost"
          emphasis="primary"
          size="sm"
          square
          type="button"
        >
          <Mic aria-hidden="true" size={16} strokeWidth={1.75} />
        </Button>
      }
    />
  );
}
