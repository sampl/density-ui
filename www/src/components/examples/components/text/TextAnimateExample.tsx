import { Button, Text, View } from "density-ui/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

export default function TextAnimateExample() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View padding="md" align="start" gap="3xl">
      <Text animationKey={animationKey} animate>
        I found three relevant results, each with current information, clear
        summaries of the key findings, and links to the original sources. You
        can compare the details at a glance, explore the topics that matter
        most, and share the next steps with your team.
      </Text>
      <Button onClick={() => setAnimationKey((key) => key + 1)}>
        <RefreshCw aria-hidden="true" size={14} />
        Replay animation
      </Button>
    </View>
  );
}
