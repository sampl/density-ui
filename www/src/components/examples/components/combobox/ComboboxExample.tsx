import { useState } from "react";
import { Combobox } from "density-ui/react";

const projects = [
  { value: "Apollo", title: "Apollo" },
  { value: "Beacon", title: "Beacon" },
  { value: "Nimbus", title: "Nimbus" },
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
