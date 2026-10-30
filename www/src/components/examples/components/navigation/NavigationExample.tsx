import { Navigation } from "density-ui/react";
import { useState } from "react";

const items = [
  { id: "overview", label: "Overview" },
  { id: "services", label: "Services" },
  { id: "alerts", label: "Alerts" },
  {
    id: "settings",
    label: "Settings",
    href: "/docs/components/navigation",
  },
];

export default function NavigationExample() {
  const [activeId, setActiveId] = useState("overview");

  return (
    <Navigation
      activeId={activeId}
      aria-label="Product navigation"
      items={items}
      onActiveIdChange={setActiveId}
    />
  );
}
