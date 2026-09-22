import { Field, Skeleton } from "density-base-ui";

export default function FieldOrientationExample() {
  return (
    <Field
      label="Project code"
      hint="Use the short code people already recognize."
      orientation="horizontal"
    >
      <Skeleton style={{ width: "100%" }} />
    </Field>
  );
}
