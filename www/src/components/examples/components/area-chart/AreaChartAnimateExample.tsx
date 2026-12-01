import { AreaChart, Button, View } from "density-ui/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { asterLabsPriceSeries } from "../charts/asterLabsPriceSeries";

export default function AreaChartAnimateExample() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View padding="md" align="start" gap="3xl">
      <AreaChart
        key={animationKey}
        animate
        aria-label="Animated Aster Labs intraday price"
        data={asterLabsPriceSeries}
        yDomain="data"
      />
      <Button onClick={() => setAnimationKey((key) => key + 1)}>
        <RefreshCw aria-hidden="true" size={14} />
        Replay animation
      </Button>
    </View>
  );
}
