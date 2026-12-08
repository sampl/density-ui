import { Fragment, useState } from "react";
import { densityDepths } from "density-ui/core";
import { RadioCards, Text, View } from "density-ui/react";

const items = [
  { value: "research", title: "Research" },
  { value: "design", title: "Design" },
  { value: "launch", title: "Launch", disabled: true },
];

export default function RadioCardsDepthExample() {
  const [value, setValue] = useState("research");
  return (
    <View gap="lg" padding="none">
      {densityDepths.map((depth) => (
        <Fragment key={depth}>
          <Text>{depth}</Text>
          <RadioCards
            aria-label="Project phases"
            items={items}
            value={value}
            onValueChange={(nextValue) => {
              if (typeof nextValue === "string") setValue(nextValue);
            }}
            depth={depth}
          />
        </Fragment>
      ))}
    </View>
  );
}
