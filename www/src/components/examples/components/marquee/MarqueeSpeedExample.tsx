import { Marquee, Text, View } from "density-ui/react";

export default function MarqueeSpeedExample() {
  return (
    <View padding="md">
      <Marquee speed={20} aria-label="Slow ticker">
        <Text>Market updates at 20 pixels per second</Text>
      </Marquee>
      <Marquee speed={80} aria-label="Fast ticker">
        <Text>Market updates at 80 pixels per second</Text>
      </Marquee>
      <Marquee speed={0} aria-label="Stopped ticker">
        <Text>Market updates with motion stopped</Text>
      </Marquee>
    </View>
  );
}
