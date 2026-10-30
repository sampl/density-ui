import { useState } from "react";
import { Checkbox } from "density-ui/react";

export default function CheckboxExample() {
  const [showArchivedProjects, setShowArchivedProjects] = useState(true);

  return (
    <Checkbox
      checked={showArchivedProjects}
      onCheckedChange={setShowArchivedProjects}
    >
      Show archived projects
    </Checkbox>
  );
}
