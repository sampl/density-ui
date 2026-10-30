import { MacTrafficLights, Toolbar } from "density-ui/react";

export default function MacTrafficLightsExample() {
  return (
    <Toolbar depth="4" padding={true} childrenStart={<MacTrafficLights />} />
  );
}
