import { Combobox } from "density-ui/react";

export default function ComboboxCatalogExample() {
  return (
    <Combobox
      items={[
        { value: "Apollo", label: "Apollo" },
        { value: "Beacon", label: "Beacon" },
        { value: "Nimbus", label: "Nimbus" },
      ]}
      label="Project"
      placeholder="Find a project"
    />
  );
}
