import { Navigation } from "density-ui/react";
import { Bell, FileText, LayoutDashboard, Settings } from "lucide-react";
import { useState } from "react";

const items = [
  {
    id: "overview",
    label: "Overview",
    childrenStart: <LayoutDashboard aria-hidden="true" size={16} />,
  },
  {
    id: "documents",
    label: "Documents",
    childrenStart: <FileText aria-hidden="true" size={16} />,
  },
  {
    id: "alerts",
    label: "Alerts",
    childrenStart: <Bell aria-hidden="true" size={16} />,
  },
  {
    id: "settings",
    label: "Settings",
    childrenStart: <Settings aria-hidden="true" size={16} />,
  },
];

export default function NavigationIconsExample() {
  const [activeId, setActiveId] = useState("overview");

  return (
    <Navigation
      activeId={activeId}
      aria-label="Navigation with icons"
      items={items}
      onActiveIdChange={setActiveId}
    />
  );
}
