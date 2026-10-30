import { Field, Skeleton } from "density-ui/react";

export default function FieldErrorExample() {
  return (
    <Field
      errorMessage="Enter a valid project code."
      hint="Use the short code people already recognize."
      label="Project code"
    >
      <Skeleton style={{ width: "100%" }} />
    </Field>
  );
}
