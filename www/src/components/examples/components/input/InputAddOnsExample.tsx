import { useState } from "react";
import { Input } from "density-ui/react";

export default function InputAddOnsExample() {
  const [domain, setDomain] = useState("example");

  return (
    <Input
      aria-label="Domain name"
      value={domain}
      onValueChange={setDomain}
      childrenStart="https://"
      childrenEnd=".com"
    />
  );
}
