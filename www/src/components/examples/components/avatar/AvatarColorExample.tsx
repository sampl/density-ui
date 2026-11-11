import { densityColors } from "density-ui/core";
import { Avatar, Text, View } from "density-ui/react";

const people = [
  { name: "Maya Chen", initials: "MC" },
  { name: "Jordan Lee", initials: "JL" },
  { name: "Ada Lovelace", initials: "AL" },
];

export default function AvatarColorExample() {
  return (
    <View gap="lg" orientation="horizontal" padding={false} wrap>
      {densityColors.map((color, index) => {
        const person = people[index % people.length];
        return (
          <View key={color} align="center" gap="xs" padding={false}>
            <Avatar
              alt={person.name}
              fallback={person.initials}
              color={color}
              size="3xl"
            />
            <Text size="sm">{color[0].toUpperCase() + color.slice(1)}</Text>
          </View>
        );
      })}
    </View>
  );
}
