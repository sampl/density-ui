import { Fragment, useState } from "react";
import { densityDepths } from "density-ui/core";
import { CheckboxCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function CheckboxCardsDepthExample() {
  const [value, setValue] = useState(["research"]);
  return (
    <View gap="lg" padding="none">
      {densityDepths.map((depth) => (
        <Fragment key={depth}>
          <Text>{depth}</Text>
          <CheckboxCards
            aria-label="Project phases"
            items={items}
            value={value}
            onValueChange={setValue}
            depth={depth}
          />
        </Fragment>
      ))}
    </View>
  );
}
