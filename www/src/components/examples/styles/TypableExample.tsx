import { useState } from "react";

import { View } from "density-ui/react";

export default function TypableExample() {
  const [value, setValue] = useState("");

  return (
    <View align="start" padding={false}>
      <label>
        Project name
        <input
          data-dn-typable
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Untitled project"
        />
      </label>
    </View>
  );
}
