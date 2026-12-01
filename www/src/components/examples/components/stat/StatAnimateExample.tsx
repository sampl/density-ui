import { Button, Stat, View } from "density-ui/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

export default function StatAnimateExample() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View padding="md" align="start" gap="3xl">
      <Stat animationKey={animationKey} animate label="CPU" value={97} />
      <Button onClick={() => setAnimationKey((key) => key + 1)}>
        <RefreshCw aria-hidden="true" size={14} />
        Replay animation
      </Button>
    </View>
  );
}
