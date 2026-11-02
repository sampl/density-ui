import {
  Button,
  Field,
  Heading,
  Input,
  Label,
  Navigation,
  Panel,
  Select,
  Switch,
  View,
} from "density-ui/react";
import {
  ArrowLeft,
  Bell,
  CreditCard,
  Settings,
  Shield,
  Users,
} from "lucide-react";

const categories = [
  { id: "general", label: "General", icon: Settings },
  { id: "members", label: "Members", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
].map(({ icon: Icon, ...category }) => ({
  ...category,
  childrenStart: <Icon aria-hidden="true" size={16} strokeWidth={1.75} />,
}));

export default function SettingsPageExample() {
  return (
    <Panel
      aria-label="Settings page example"
      border="border"
      gap="none"
      padding={false}
    >
      <View layout="grid" padding={false} gap="none" style={styles.shell}>
        <Panel
          aria-label="Settings sidebar"
          role="complementary"
          depth="2"
          gap="xl"
        >
          <View orientation="horizontal" align="center" padding={false}>
            <Button aria-label="Back" emphasis="ghost-primary" square>
              <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.75} />
            </Button>
            <Heading
              padding={false}
              title={
                <Label as="h2" title>
                  Settings
                </Label>
              }
            />
          </View>
          <Input
            aria-label="Search settings"
            type="search"
            size="lg"
            emphasis="outline"
            placeholder="Search settings..."
            value=""
            readOnly
          />
          <Navigation
            aria-label="Settings categories"
            size="lg"
            orientation="vertical"
            activeId="general"
            items={categories}
            padding={false}
          />
        </Panel>
        <View
          role="main"
          aria-label="General settings"
          depth="1"
          align="center"
          gap="xl"
          style={styles.main}
        >
          <View gap="xl" padding={false} style={styles.content}>
            <Heading
              padding={false}
              size="xl"
              title={
                <Label as="h1" title>
                  General
                </Label>
              }
              subtitle="Manage your profile, workspace, and preferences"
            />
            <View padding={false} style={styles.sections}>
              <View
                depth="2"
                gap="xl"
                style={styles.section}
                role="group"
                aria-label="Profile"
              >
                <View padding={false} gap="xl">
                  <Field
                    orientation="horizontal"
                    hintPlacement="label"
                    controlAlign="end"
                    label="Full name"
                  >
                    <Input emphasis="secondary" value="Mira Chen" readOnly />
                  </Field>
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
              </View>
              <View
                depth="2"
                gap="xl"
                style={styles.section}
                role="group"
                aria-label="Workspace"
              >
                <View padding={false} gap="xl">
                  <Field
                    orientation="horizontal"
                    hintPlacement="label"
                    controlAlign="end"
                    label="Workspace name"
                  >
                    <Input emphasis="secondary" value="Aster Studio" readOnly />
                  </Field>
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
              </View>
              <View
                depth="2"
                gap="xl"
                style={styles.section}
                role="group"
                aria-label="Preferences"
              >
                <View padding={false} gap="xl">
                  <Field
                    orientation="horizontal"
                    hintPlacement="label"
                    controlAlign="end"
                    label="Language"
                  >
                    <Select
                      emphasis="secondary"
                      value="en"
                      readOnly
                      items={[
                        { value: "en", label: "English (United States)" },
                      ]}
                    />
                  </Field>
                  <Field
                    orientation="horizontal"
                    hintPlacement="label"
                    controlAlign="end"
                    label="Time zone"
                  >
                    <Select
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
                </View>
                <Field
                  orientation="horizontal"
                  hintPlacement="label"
                  controlAlign="end"
                  label="Email notifications"
                  hint="Get account activity and important workspace notifications"
                >
                  <Switch checked readOnly />
                </Field>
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
    </Panel>
  );
}

// View has no inset scale, so these layouts use shared Density tokens.
const styles = {
  shell: {
    gridTemplateColumns: "13rem minmax(28rem, 1fr)",
    minHeight: "44rem",
    overflowX: "auto",
  },
  main: {
    paddingBlock:
      "calc(var(--dn-size-current-height) * 1.5 * var(--dn-padding-factor))",
  },
  sections: {
    gap: "calc(var(--dn-size-current-gap) * 4)",
  },
  section: {
    padding:
      "calc(var(--dn-size-current-height) * 0.5 * var(--dn-padding-factor))",
    borderRadius: "var(--dn-radius-sm)",
  },
  content: {
    maxWidth: "48rem",
  },
} as const;
