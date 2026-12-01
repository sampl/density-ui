import { useState, type ComponentProps } from "react";
import { Switch, View } from "density-ui/react";

function EmphasisSwitch({
  appearance,
  emphasis,
  children,
}: Pick<
  ComponentProps<typeof Switch>,
  "appearance" | "emphasis" | "children"
>) {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch
      appearance={appearance}
      checked={enabled}
      emphasis={emphasis}
      onCheckedChange={setEnabled}
    >
      {children}
    </Switch>
  );
}

export default function SwitchEmphasisExample() {
  return (
    <View padding="md">
      <EmphasisSwitch emphasis="primary">Primary</EmphasisSwitch>
      <EmphasisSwitch emphasis="secondary">Secondary</EmphasisSwitch>
      <EmphasisSwitch appearance="outline" emphasis="primary">
        Outline
      </EmphasisSwitch>
      <EmphasisSwitch appearance="ghost" emphasis="primary">
        Ghost primary
      </EmphasisSwitch>
      <EmphasisSwitch appearance="ghost" emphasis="tertiary">
        Ghost tertiary
      </EmphasisSwitch>
    </View>
  );
}
