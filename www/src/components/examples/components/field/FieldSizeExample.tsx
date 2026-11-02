import { useState } from "react";
import { Field, Input, View } from "density-ui/react";

export default function FieldSizeExample() {
  const [name, setName] = useState("Aster Studio");
  return (
    <View gap="xl" padding={false}>
      <Field label="Workspace name (2xs)" hint="Shown to your team." size="2xs">
        <Input value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Workspace name (xs)" hint="Shown to your team." size="xs">
        <Input value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Workspace name (sm)" hint="Shown to your team." size="sm">
        <Input value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Workspace name (md)" hint="Shown to your team." size="md">
        <Input value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Workspace name (lg)" hint="Shown to your team." size="lg">
        <Input value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Workspace name (xl)" hint="Shown to your team." size="xl">
        <Input value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Workspace name (2xl)" hint="Shown to your team." size="2xl">
        <Input value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Workspace name (3xl)" hint="Shown to your team." size="3xl">
        <Input value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
    </View>
  );
}
