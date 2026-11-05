import { Marquee, Stat, Text } from "density-ui/react";

export default function MarqueeExample() {
  return (
    <Marquee aria-label="Sample stock ticker">
      <Text>ASTER</Text>
      <Stat monospace color="success" value="+1.4%" />
      <Text>NORTH</Text>
      <Stat monospace color="destructive" value="-0.6%" />
      <Text>HELIO</Text>
      <Stat monospace color="success" value="+2.1%" />
    </Marquee>
  );
}
