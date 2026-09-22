import { MacTrafficLights, Toolbar } from "density-base-ui";

export default function MacTrafficLightsVariantExample() {
  return (
    <>
      <Toolbar
        depth="4"
        padding={true}
        childrenStart={
          <MacTrafficLights
            aria-label="Color window controls"
            variant="color"
          />
        }
      />
      <Toolbar
        depth="4"
        padding={true}
        childrenStart={
          <MacTrafficLights aria-label="Gray window controls" variant="gray" />
        }
      />
    </>
  );
}
