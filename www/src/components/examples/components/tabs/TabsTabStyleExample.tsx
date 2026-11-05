import { Tabs, View, type TabsTabStyle } from "density-ui/react";
import { useState } from "react";

const items = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity" },
  { id: "settings", label: "Settings" },
];

function StyledTabs({ tabStyle }: { tabStyle: TabsTabStyle }) {
  const [value, setValue] = useState("overview");

  return (
    <Tabs
      aria-label={`${tabStyle} tabs`}
      depth={tabStyle === "well" ? "1" : undefined}
      items={items}
      onValueChange={setValue}
      tabStyle={tabStyle}
      value={value}
    />
  );
}

export default function TabsTabStyleExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      <StyledTabs tabStyle="button" />
      <StyledTabs tabStyle="block" />
      <StyledTabs tabStyle="underline" />
      <StyledTabs tabStyle="well" />
    </View>
  );
}
