import { useState } from "react";
import { File, Folder } from "lucide-react";
import { Select } from "density-ui/react";

export default function SelectOptionIconExample() {
  const [value, setValue] = useState("folder");

  return (
    <Select
      aria-label="Item type"
      items={[
        {
          value: "folder",
          title: "Folder",
          childrenStart: <Folder size={16} />,
        },
        { value: "file", title: "File", childrenStart: <File size={16} /> },
      ]}
      value={value}
      onValueChange={(nextValue) => {
        if (typeof nextValue === "string") setValue(nextValue);
      }}
    />
  );
}
