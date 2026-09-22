import { MacTrafficLights, Toolbar } from "density-base-ui";

export default function MacTrafficLightsExample() {
  return (
    <Toolbar depth="4" padding={true} childrenStart={<MacTrafficLights />} />
  );
}
