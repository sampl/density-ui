import { Tabs, View } from "density-ui/react";
import { useState } from "react";

const items = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity" },
  { id: "settings", label: "Settings" },
];

function StyledTabs({
  tabStyle,
}: {
  tabStyle: "button" | "block" | "underline";
}) {
  const [value, setValue] = useState("overview");

  return (
    <Tabs
      aria-label={`${tabStyle} tabs`}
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
    </View>
  );
}
