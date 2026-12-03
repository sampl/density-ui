// cspell:ignore Worktrees
import {
  Close,
  Field,
  Input,
  List,
  Text,
  Select,
  Separator,
  Switch,
  View,
} from "density-ui/react";
import {
  Activity,
  Bell,
  Cloud,
  Columns2,
  CreditCard,
  GitBranch,
  Laptop,
  Network,
  Palette,
  Plug,
  Settings,
  Shield,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import "../example-app-root.css";
import "./settings-page.css";

const categoryGroups = [
  {
    name: "Preferences",
    items: [
      { name: "General", icon: Settings },
      { name: "Notifications", icon: Bell },
      { name: "Appearance", icon: Palette },
    ],
  },
  {
    name: "Account and access",
    items: [
      { name: "Account", icon: UserRound },
      { name: "Members", icon: Users },
      { name: "Billing and payments", icon: CreditCard },
      { name: "Usage", icon: Activity },
      { name: "Security", icon: Shield },
      { name: "Parental limits", icon: ShieldCheck },
    ],
  },
  {
    name: "Tools",
    items: [
      { name: "Plugins", icon: Plug },
      { name: "Computer use", icon: Laptop },
      { name: "Cloud", icon: Cloud },
      { name: "Worktrees", icon: Columns2 },
      { name: "Git", icon: GitBranch },
      { name: "Remote access", icon: Network },
    ],
  },
];

function SettingsCategories() {
  return (
    <View
      role="navigation"
      aria-label="Settings categories"
      gap="3xl"
      padding="none"
    >
      {categoryGroups.map(({ name, items }) => (
        <View key={name} role="group" aria-label={name} gap="sm" padding="none">
          <Text size="xs" title emphasis="tertiary">
            {name}
          </Text>
          <List
            size="md"
            items={items.map(({ name: itemName, icon: Icon }) => {
              const selected = itemName === "General";
              return {
                id: itemName,
                kind: "action",
                title: itemName,
                "aria-current": selected ? "page" : undefined,
                "data-selected": selected ? "" : undefined,
                emphasis: "secondary",
                childrenStart: (
                  <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
                ),
              };
            })}
          />
        </View>
      ))}
    </View>
  );
}

export default function SettingsPageExample() {
  return (
    <View
      aria-label="Settings page example"
      className="example-app-root settings-example"
      overflow="clip"
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding="none"
    >
      <View
        className="settings-example-backdrop"
        aria-hidden="true"
        padding="none"
      />
      <View
        radius="sm"
        className="settings-example-dialog"
        rows={["fill"]}
        overflow="hidden"
        role="dialog"
        aria-label="Settings"
        layout="grid"
        gap="none"
        padding="none"
      >
        <Close
          className="settings-example-dialog-close"
          aria-label="Close settings"
          aria-disabled="true"
          appearance="ghost"
          emphasis="primary"
          tabIndex={-1}
        />
        <SettingsContent />
      </View>
    </View>
  );
}

function SettingsContent() {
  return (
    <View
      className="settings-example-content"
      rows={["fill"]}
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding="none"
    >
      <View
        padding="lg"
        border="none"
        aria-label="Settings sidebar"
        role="complementary"
        depth={0}
        gap="xl"
        scroll
      >
        <View gap="3xl" padding="none">
          <Input
            aria-label="Search settings"
            type="search"
            size="lg"
            emphasis="secondary"
            placeholder="Search settings..."
            value=""
            readOnly
          />
          <SettingsCategories />
        </View>
      </View>
      <View
        padding="md"
        border="none"
        role="main"
        aria-label="General settings"
        className="settings-example-main"
        depth={-2}
        gap="xl"
        scroll
      >
        <View align="center">
          <View className="settings-example-groups" padding="none">
            <View
              padding="md"
              depth={1}
              gap="xs"
              radius="sm"
              className="settings-example-section"
              role="group"
              aria-label="Profile"
            >
              <Field
                orientation="horizontal"
                hintPlacement="label"
                controlAlign="end"
                label="Full name"
              >
                <Input emphasis="secondary" value="Mira Chen" readOnly />
              </Field>
              <Separator gap="sm" />
              <Field
                orientation="horizontal"
                hintPlacement="label"
                controlAlign="end"
                label="Email address"
              >
                <Input
                  emphasis="secondary"
                  type="email"
                  value="mira@aster.design"
                  readOnly
                />
              </Field>
            </View>
            <View
              padding="md"
              depth={1}
              gap="xs"
              radius="sm"
              className="settings-example-section"
              role="group"
              aria-label="Workspace"
            >
              <Field
                orientation="horizontal"
                hintPlacement="label"
                controlAlign="end"
                label="Workspace name"
              >
                <Input emphasis="secondary" value="Aster Studio" readOnly />
              </Field>
              <Separator gap="sm" />
              <Field
                orientation="horizontal"
                hintPlacement="label"
                controlAlign="end"
                label="Website"
              >
                <Input
                  emphasis="secondary"
                  type="url"
                  value="https://aster.design"
                  readOnly
                />
              </Field>
            </View>
            <View
              padding="md"
              depth={1}
              gap="xs"
              radius="sm"
              className="settings-example-section"
              role="group"
              aria-label="Preferences"
            >
              <Field
                orientation="horizontal"
                hintPlacement="label"
                controlAlign="end"
                label="Language"
              >
                <Select
                  appearance="filled"
                  emphasis="secondary"
                  value="en"
                  readOnly
                  items={[{ value: "en", title: "English (United States)" }]}
                />
              </Field>
              <Separator gap="sm" />
              <Field
                orientation="horizontal"
                hintPlacement="label"
                controlAlign="end"
                label="Time zone"
              >
                <Select
                  appearance="filled"
                  emphasis="secondary"
                  value="america-new-york"
                  readOnly
                  items={[
                    {
                      value: "america-new-york",
                      title: "New York (Eastern Time)",
                    },
                  ]}
                />
              </Field>
              <Separator gap="sm" />
              <Field
                orientation="horizontal"
                hintPlacement="label"
                controlAlign="end"
                label="Email notifications"
                hint="Get account activity and important workspace notifications"
              >
                <Switch checked readOnly />
              </Field>
              <Separator gap="sm" />
              <Field
                orientation="horizontal"
                hintPlacement="label"
                controlAlign="end"
                label="Product updates"
                hint="Hear about new features and improvements"
              >
                <Switch checked={false} readOnly />
              </Field>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
