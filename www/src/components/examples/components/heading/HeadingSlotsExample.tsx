import { Button, Heading, View } from "density-ui/react";
import { ChartLine } from "lucide-react";

export default function HeadingSlotsExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Heading
        title="Weekly visitors"
        subtitle="Compared with the previous seven days"
        childrenEnd={<Button>View report</Button>}
      />
      <Heading
        title="Weekly visitors"
        subtitle="Compared with the previous seven days"
        childrenStart={<ChartLine aria-hidden="true" size={16} />}
        childrenEnd={<Button>View report</Button>}
      />
    </View>
  );
}
