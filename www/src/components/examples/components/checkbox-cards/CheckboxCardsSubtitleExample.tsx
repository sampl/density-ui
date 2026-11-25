import { useState } from "react";
import { CheckboxCards, Text, View } from "density-ui/react";

export default function CheckboxCardsSubtitleExample() {
  const [value, setValue] = useState(["email"]);

  return (
    <View gap="lg" padding={false}>
      {(["vertical", "horizontal"] as const).map((textOrientation) => (
        <View key={textOrientation} gap="xs" padding={false}>
          <Text title>
            {textOrientation === "vertical" ? "Vertical" : "Horizontal"}
          </Text>
          <CheckboxCards
            aria-label={`Notifications (${textOrientation})`}
            textOrientation={textOrientation}
            value={value}
            onValueChange={setValue}
            items={[
              {
                value: "email",
                title: "Email",
                subtitle: "Receive a summary of activity in your workspace.",
              },
              {
                value: "push",
                title: "Push",
                subtitle: "See updates on your device as they happen.",
              },
            ]}
          />
        </View>
      ))}
    </View>
  );
}
