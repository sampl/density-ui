import { Field, Skeleton } from "density-ui/react";

export default function FieldExample() {
  return (
    <Field
      label="Project code"
      hint="Use the short code people already recognize."
    >
      <Skeleton style={{ width: "100%" }} />
    </Field>
  );
}
