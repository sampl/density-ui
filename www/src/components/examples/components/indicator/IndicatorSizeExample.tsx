import { Indicator, View } from "density-ui/react";

export default function IndicatorSizeExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <View
        align="center"
        gap="md"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Indicator size="2xs" />
        2xs
      </View>
      <View
        align="center"
        gap="md"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Indicator size="xs" />
        xs
      </View>
      <View
        align="center"
        gap="md"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Indicator size="sm" />
        sm
      </View>
      <View
        align="center"
        gap="md"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Indicator size="md" />
        md
      </View>
      <View
        align="center"
        gap="md"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Indicator size="lg" />
        lg
      </View>
      <View
        align="center"
        gap="md"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Indicator size="xl" />
        xl
      </View>
      <View
        align="center"
        gap="md"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Indicator size="2xl" />
        2xl
      </View>
      <View
        align="center"
        gap="md"
        orientation="horizontal"
        padding={false}
        wrap
      >
        <Indicator size="3xl" />
        3xl
      </View>
    </View>
  );
}
