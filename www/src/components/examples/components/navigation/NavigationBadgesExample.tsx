import { Badge, Navigation } from "density-ui/react";
import { useState } from "react";

const items = [
  { id: "overview", label: "Overview", childrenEnd: <Badge>2</Badge> },
  { id: "services", label: "Services", childrenEnd: <Badge>8</Badge> },
  { id: "alerts", label: "Alerts", childrenEnd: <Badge>3</Badge> },
  { id: "settings", label: "Settings", childrenEnd: <Badge>1</Badge> },
];

export default function NavigationBadgesExample() {
  const [activeId, setActiveId] = useState("overview");

  return (
    <Navigation
      activeId={activeId}
      aria-label="Navigation with badges"
      items={items}
      onActiveIdChange={setActiveId}
    />
  );
}
