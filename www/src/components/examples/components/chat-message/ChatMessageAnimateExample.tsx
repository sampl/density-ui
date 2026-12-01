import { Button, ChatMessage, View } from "density-ui/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

export default function ChatMessageAnimateExample() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View padding="md" align="start" gap="3xl">
      <ChatMessage animationKey={animationKey} animate author="agent">
        I found three relevant results, each with current information.
      </ChatMessage>
      <Button onClick={() => setAnimationKey((key) => key + 1)}>
        <RefreshCw aria-hidden="true" size={14} />
        Replay animation
      </Button>
    </View>
  );
}
