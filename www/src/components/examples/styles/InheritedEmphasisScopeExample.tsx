import { useState } from "react";
import type { DensityEmphasis } from "density-ui/core";
import { Button, Heading, Text, Toggle, View } from "density-ui/react";

function EmphasisScope({ emphasis }: { emphasis: DensityEmphasis }) {
  const [pressed, setPressed] = useState(false);

  return (
    <View border="border" emphasis={emphasis} gap="sm">
      <Heading
        padding={false}
        title={<code>{`emphasis="${emphasis}"`}</code>}
      />
      <View
        align="center"
        gap="sm"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Text>Text</Text>
        <Button appearance="ghost" type="button">
          Button
        </Button>
        <Toggle
          appearance="ghost"
          onPressedChange={setPressed}
          pressed={pressed}
        >
          Toggle
        </Toggle>
      </View>
    </View>
  );
}

export default function InheritedEmphasisScopeExample() {
  return (
    <View gap="md" padding={false}>
      <EmphasisScope emphasis="primary" />
      <EmphasisScope emphasis="secondary" />
      <EmphasisScope emphasis="tertiary" />
    </View>
  );
}
