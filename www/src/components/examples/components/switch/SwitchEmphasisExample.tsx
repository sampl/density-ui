import { useState, type ComponentProps } from "react";
import { Switch, View } from "density-ui/react";

function EmphasisSwitch({
  emphasis,
  children,
}: Pick<ComponentProps<typeof Switch>, "emphasis" | "children">) {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch checked={enabled} emphasis={emphasis} onCheckedChange={setEnabled}>
      {children}
    </Switch>
  );
}

export default function SwitchEmphasisExample() {
  return (
    <View>
      <EmphasisSwitch emphasis="primary">Primary</EmphasisSwitch>
      <EmphasisSwitch emphasis="secondary">Secondary</EmphasisSwitch>
      <EmphasisSwitch emphasis="outline">Outline</EmphasisSwitch>
      <EmphasisSwitch emphasis="ghost-primary">Ghost primary</EmphasisSwitch>
    </View>
  );
}
