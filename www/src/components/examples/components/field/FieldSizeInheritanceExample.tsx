import { useState } from "react";
import { Field, Input, Select, Switch, View } from "density-ui/react";

const languages = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
];

export default function FieldSizeInheritanceExample() {
  const [language, setLanguage] = useState<string | null>("en");
  const updateLanguage = (value: unknown) => {
    if (typeof value === "string" || value === null) setLanguage(value);
  };
  const [notifications, setNotifications] = useState(true);
  const [name, setName] = useState("Aster Studio");
  return (
    <View gap="xl" padding={false}>
      <Field label="Language (sm)" size="sm" orientation="horizontal">
        <Select
          items={languages}
          value={language}
          onValueChange={updateLanguage}
        />
      </Field>
      <Field label="Notifications (sm)" size="sm" orientation="horizontal">
        <Switch checked={notifications} onCheckedChange={setNotifications} />
      </Field>
      <Field label="Language (md)" size="md" orientation="horizontal">
        <Select
          items={languages}
          value={language}
          onValueChange={updateLanguage}
        />
      </Field>
      <Field label="Notifications (md)" size="md" orientation="horizontal">
        <Switch checked={notifications} onCheckedChange={setNotifications} />
      </Field>
      <Field label="Language (lg)" size="lg" orientation="horizontal">
        <Select
          items={languages}
          value={language}
          onValueChange={updateLanguage}
        />
      </Field>
      <Field label="Notifications (lg)" size="lg" orientation="horizontal">
        <Switch checked={notifications} onCheckedChange={setNotifications} />
      </Field>
      <Field
        label="Small label, large control"
        hint="The child overrides the Field scope."
        size="sm"
      >
        <Input
          size="lg"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </Field>
    </View>
  );
}
