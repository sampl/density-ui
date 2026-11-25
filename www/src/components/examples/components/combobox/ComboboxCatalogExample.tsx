import { Combobox } from "density-ui/react";

export default function ComboboxCatalogExample() {
  return (
    <Combobox
      items={[
        { value: "Apollo", title: "Apollo" },
        { value: "Beacon", title: "Beacon" },
        { value: "Nimbus", title: "Nimbus" },
      ]}
      label="Project"
      placeholder="Find a project"
    />
  );
}
