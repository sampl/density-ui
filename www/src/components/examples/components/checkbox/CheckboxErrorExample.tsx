import { useState } from "react";
import { Checkbox } from "density-ui/react";

export default function CheckboxErrorExample() {
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  return (
    <Checkbox
      checked={acceptedTerms}
      onCheckedChange={setAcceptedTerms}
      errorMessage="Accept the terms to continue."
      hint="Required before creating the project."
      label="Terms"
    >
      I accept the terms.
    </Checkbox>
  );
}
