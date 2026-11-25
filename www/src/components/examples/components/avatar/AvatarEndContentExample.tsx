import { Avatar, Badge, Indicator, Text, View } from "density-ui/react";
import { Check, Moon, Star } from "lucide-react";

export default function AvatarEndContentExample() {
  return (
    <View align="center" gap="lg" orientation="horizontal" padding={false} wrap>
      <Avatar
        alt="Maya Chen"
        role="img"
        aria-label="Maya Chen, online"
        fallback="MC"
        size="3xl"
        childrenEnd={<Indicator color="success" size="3xl" />}
      />
      <Avatar
        alt="Jordan Lee"
        role="img"
        aria-label="Jordan Lee, away"
        fallback="JL"
        size="3xl"
        childrenEnd={<Indicator color="warning" size="3xl" />}
      />
      <Avatar
        alt="Ada Lovelace"
        fallback="AL"
        size="3xl"
        childrenEnd={
          <Badge
            role="img"
            aria-label="Verified"
            color="success"
            size="2xs"
            childrenStart={<Check aria-hidden="true" strokeWidth={1.75} />}
          />
        }
      />
      <Avatar
        alt="Grace Hopper"
        fallback="GH"
        size="3xl"
        childrenEnd={
          <Badge
            role="img"
            aria-label="Do not disturb"
            size="2xs"
            childrenStart={<Moon aria-hidden="true" strokeWidth={1.75} />}
          />
        }
      />
      <View
        align="center"
        depth={-1}
        gap="lg"
        orientation="horizontal"
        padding="lg"
        radius="lg"
        width="auto"
      >
        <Avatar
          alt="Riley Taylor"
          role="img"
          aria-label="Riley Taylor, team lead, online"
          fallback="RT"
          size="3xl"
          childrenStart={
            <Badge
              size="2xs"
              childrenStart={<Star aria-hidden="true" strokeWidth={1.75} />}
            />
          }
          childrenEnd={<Indicator color="success" size="3xl" />}
        />
        <Text size="xs">Recessed surface</Text>
      </View>
    </View>
  );
}
