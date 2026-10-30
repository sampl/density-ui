import { Button, TextAnimation, View } from "density-ui/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

export default function TextAnimationExample() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View>
      <TextAnimation
        animationKey={animationKey}
        animate
        text="I found three relevant results, each with current information."
      />
      <Button onClick={() => setAnimationKey((key) => key + 1)}>
        <RefreshCw aria-hidden="true" size={14} />
        Replay animation
      </Button>
    </View>
  );
}
