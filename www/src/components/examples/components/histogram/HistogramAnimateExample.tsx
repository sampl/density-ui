import { Button, Histogram, View } from "density-ui/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { asterLabsVolumeSamples } from "../charts/asterLabsVolumeSeries";

export default function HistogramAnimateExample() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View padding="md" align="start" gap="3xl">
      <Histogram
        key={animationKey}
        animate
        aria-label="Animated Aster Labs intraday volume distribution"
        data={asterLabsVolumeSamples}
      />
      <Button onClick={() => setAnimationKey((key) => key + 1)}>
        <RefreshCw aria-hidden="true" size={14} />
        Replay animation
      </Button>
    </View>
  );
}
