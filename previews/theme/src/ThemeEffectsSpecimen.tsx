import { useState } from "react";
import { Button, Input, Text, View } from "density-ui/react";
import { densityThemeVariables } from "density-ui/theme";

export const themeEffects = densityThemeVariables.filter(
  ({ categoryPath }) =>
    categoryPath[0] === "effects" &&
    ["depth", "clickable", "typable"].includes(categoryPath[1] ?? ""),
);

export function ThemeEffectsSpecimen({
  values,
}: {
  values?: Readonly<Record<string, string>>;
}) {
  const [selected, setSelected] = useState(true);
  const [price, setPrice] = useState("6021.25");

  return (
    <View role="region" aria-label="Surface effects" padding="none" gap="sm">
      <View
        padding="md"
        role="group"
        aria-label="Raised surround"
        depth={1}
        radius="md"
        gap="sm"
      >
        <Text title size="xs">
          Raised surround
        </Text>
        <View
          padding="md"
          role="group"
          aria-label="Inset well"
          depth={-2}
          radius="sm"
        >
          <View
            role="group"
            aria-label="Transparent wrapper"
            padding="none"
            gap="sm"
          >
            <Text size="xs" emphasis="secondary">
              Inset well
            </Text>
            <View orientation="horizontal" padding="none" gap="sm" wrap>
              <Button emphasis="secondary">Preview action</Button>
              <Button
                emphasis="secondary"
                selected={selected}
                aria-pressed={selected}
                onClick={() => setSelected(!selected)}
              >
                Toggle preview
              </Button>
              <Button disabled>Disabled action</Button>
            </View>
            <Input
              aria-label="Order price"
              value={price}
              onValueChange={setPrice}
              emphasis="secondary"
              childrenStart={<Text emphasis="secondary">Limit</Text>}
              childrenEnd={<Text emphasis="secondary">USD</Text>}
            />
          </View>
        </View>
        <View
          padding="md"
          role="group"
          aria-label="Flat nested theme"
          data-dn-theme="density-modern-dark"
          depth={0}
          radius="sm"
          orientation="horizontal"
          align="center"
          justify="between"
          wrap
        >
          <Text size="xs" emphasis="secondary">
            Flat nested theme
          </Text>
          <Button emphasis="secondary">Flat action</Button>
        </View>
      </View>
      <details className="theme-effect-inventory">
        <summary>Surface effect variables</summary>
        <dl>
          {themeEffects.map(({ name }) => (
            <div key={name}>
              <dt>
                <code>{name}</code>
              </dt>
              <dd>{values?.[name] || "Not resolved"}</dd>
            </div>
          ))}
        </dl>
      </details>
    </View>
  );
}
