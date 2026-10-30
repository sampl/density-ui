import { Button, NumberAnimation, View } from "density-ui/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

export default function NumberAnimationExample() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View>
      <NumberAnimation animationKey={animationKey} animate value={97} />
      <Button onClick={() => setAnimationKey((key) => key + 1)}>
        <RefreshCw aria-hidden="true" size={14} />
        Replay animation
      </Button>
    </View>
  );
}
