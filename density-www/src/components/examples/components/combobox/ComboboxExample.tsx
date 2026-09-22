import { useState } from "react";
import { Combobox } from "density-base-ui";

const projects = [
  { value: "Apollo", label: "Apollo" },
  { value: "Beacon", label: "Beacon" },
  { value: "Nimbus", label: "Nimbus" },
];

export default function ComboboxExample() {
  const [project, setProject] = useState(projects[1]);

  return (
    <Combobox
      items={projects}
      value={project}
      onValueChange={(nextProject) => {
        setProject(nextProject as (typeof projects)[number]);
      }}
      placeholder="Find a project"
    />
  );
}
