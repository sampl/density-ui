import { Field, Skeleton, View } from "density-ui/react";

export default function FieldHintPlacementExample() {
  return (
    <View gap="xl" padding={false}>
      <Field
        label="Workspace name"
        hint="Shown to everyone in your workspace."
        orientation="horizontal"
        hintPlacement="control"
      >
        <Skeleton style={{ width: "100%" }} />
      </Field>
      <Field
        label="Email notifications"
        hint="Get important workspace updates."
        orientation="horizontal"
        hintPlacement="label"
      >
        <Skeleton style={{ width: "100%" }} />
      </Field>
    </View>
  );
}
