import { Badge, Navigation } from "density-ui/react";
import { Activity, Gauge, TriangleAlert, Zap } from "lucide-react";
import { useState } from "react";

const items = [
  {
    id: "traffic",
    label: "Traffic",
    childrenStart: <Activity aria-hidden="true" size={16} />,
  },
  {
    id: "latency",
    label: "Latency",
    childrenStart: <Gauge aria-hidden="true" size={16} />,
  },
  {
    id: "errors",
    label: "Errors",
    childrenStart: <TriangleAlert aria-hidden="true" size={16} />,
    childrenEnd: <Badge>2</Badge>,
  },
  {
    id: "capacity",
    label: "Capacity",
    childrenStart: <Zap aria-hidden="true" size={16} />,
  },
];

export default function NavigationVerticalExample() {
  const [activeId, setActiveId] = useState("traffic");

  return (
    <Navigation
      activeId={activeId}
      aria-label="Metrics navigation"
      items={items}
      onActiveIdChange={setActiveId}
      orientation="vertical"
      style={{ maxWidth: "14rem" }}
    />
  );
}
