import { BarChart, Button, View } from "density-ui/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

const requestsByRoute = [
  { label: "Search", value: 84 },
  { label: "Projects", value: 63 },
  { label: "Settings", value: 41 },
  { label: "Billing", value: 28 },
];

export default function BarChartAnimateExample() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View padding="md" align="start" gap="3xl">
      <BarChart
        key={animationKey}
        animate
        aria-label="Animated requests by route"
        data={requestsByRoute}
      />
      <Button onClick={() => setAnimationKey((key) => key + 1)}>
        <RefreshCw aria-hidden="true" size={14} />
        Replay animation
      </Button>
    </View>
  );
}
