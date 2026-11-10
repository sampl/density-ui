import { useState, type ComponentProps } from "react";
import { Toggle, View } from "density-ui/react";

function ExampleToggle({
  appearance,
  emphasis,
  children,
}: Pick<
  ComponentProps<typeof Toggle>,
  "appearance" | "emphasis" | "children"
>) {
  const [pressed, setPressed] = useState(false);

  return (
    <Toggle
      appearance={appearance}
      emphasis={emphasis}
      onPressedChange={setPressed}
      pressed={pressed}
    >
      {children}
    </Toggle>
  );
}

export default function ToggleEmphasisExample() {
  return (
    <View gap="sm" orientation="horizontal" padding={false} wrap>
      <ExampleToggle appearance="filled" emphasis="primary">
        Primary filled
      </ExampleToggle>
      <ExampleToggle appearance="outline" emphasis="primary">
        Primary outline
      </ExampleToggle>
      <ExampleToggle appearance="outline" emphasis="secondary">
        Secondary outline
      </ExampleToggle>
      <ExampleToggle appearance="ghost" emphasis="tertiary">
        Tertiary ghost
      </ExampleToggle>
    </View>
  );
}
