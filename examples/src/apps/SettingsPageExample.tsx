// cspell:ignore Worktrees
import {
  Close,
  Field,
  Input,
  ListItem,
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
import "./example-app-root.css";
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
      padding={false}
    >
      {categoryGroups.map(({ name, items }) => (
        <View
          key={name}
          role="group"
          aria-label={name}
          gap="sm"
          padding={false}
        >
          <Text size="xs" title emphasis="tertiary">
            {name}
          </Text>
          <View gap="none" padding={false}>
            {items.map(({ name: itemName, icon: Icon }) => {
              const selected = itemName === "General";
              return (
                <ListItem
                  key={itemName}
                  type="button"
                  aria-current={selected ? "page" : undefined}
                  data-selected={selected ? "" : undefined}
                  title={itemName}
                  size="md"
                  emphasis="secondary"
                  childrenStart={
                    <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
                  }
                />
              );
            })}
          </View>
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
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding={false}
    >
      <View
        className="settings-example-backdrop"
        aria-hidden="true"
        padding={false}
      />
      <View
        className="settings-example-dialog"
        role="dialog"
        aria-label="Settings"
        layout="grid"
        gap="none"
        padding={false}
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
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding={false}
    >
      <View
        border="none"
        aria-label="Settings sidebar"
        role="complementary"
        className="settings-example-sidebar"
        depth={0}
        gap="xl"
        scroll
      >
        <View gap="3xl" padding={false}>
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
        border="none"
        role="main"
        aria-label="General settings"
        depth={-2}
        gap="xl"
        scroll
        style={styles.main}
      >
        <View padding={false} style={styles.groups}>
          <View
            depth={1}
            gap="xs"
            style={styles.section}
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
            <Separator padding="sm" />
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
            depth={1}
            gap="xs"
            style={styles.section}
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
            <Separator padding="sm" />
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
            depth={1}
            gap="xs"
            style={styles.section}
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
                items={[{ value: "en", label: "English (United States)" }]}
              />
            </Field>
            <Separator padding="sm" />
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
                    label: "New York (Eastern Time)",
                  },
                ]}
              />
            </Field>
            <Separator padding="sm" />
            <Field
              orientation="horizontal"
              hintPlacement="label"
              controlAlign="end"
              label="Email notifications"
              hint="Get account activity and important workspace notifications"
            >
              <Switch checked readOnly />
            </Field>
            <Separator padding="sm" />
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
  );
}

// View has no inset scale, so these layouts use shared Density tokens.
const styles = {
  main: {
    minHeight: 0,
    paddingBlock:
      "calc(var(--dn-size-current-height) * 1.5 * var(--dn-padding-factor))",
  },
  groups: {
    // Double the 3xl gap, the largest named option.
    gap: "1.25rem",
    maxWidth: "48rem",
    marginInline: "auto",
  },
  section: {
    padding:
      "calc(var(--dn-size-current-height) * 0.5 * var(--dn-padding-factor))",
    borderRadius: "var(--dn-radius-sm)",
  },
} as const;
