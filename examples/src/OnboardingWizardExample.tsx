import {
  Avatar,
  Button,
  Checkbox,
  Heading,
  Indicator,
  Label,
  ListItem,
  Panel,
  View,
} from "density-ui/react";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import { useId } from "react";

const steps = [
  { title: "Your account", status: "complete" },
  { title: "Team details", status: "complete" },
  { title: "Goals", status: "current" },
  { title: "Invite teammates", status: "upcoming" },
  { title: "Review and finish", status: "upcoming" },
] as const;

const choices = [
  {
    title: "Manage projects",
    description: "Plan work, assign tasks, and track deadlines.",
    checked: true,
  },
  {
    title: "Share knowledge",
    description: "Give your team one place for docs and decisions.",
    checked: true,
  },
  {
    title: "Track team goals",
    description: "Set shared goals and see how they’re progressing.",
    checked: false,
  },
];

export default function OnboardingWizardExample() {
  const titleId = useId();

  return (
    <Panel
      role="region"
      aria-label="Onboarding wizard example"
      className="onboarding-wizard"
      depth="2"
      border="border"
      padding={false}
      gap="none"
    >
      <View
        role="banner"
        className="onboarding-wizard-top"
        orientation="horizontal"
        align="center"
        justify="between"
        padding={false}
      >
        <View
          className="onboarding-wizard-cluster"
          orientation="horizontal"
          align="center"
          gap="sm"
          padding={false}
        >
          <Layers aria-hidden="true" size={24} strokeWidth={1.75} />
          <Label size="xl" title>
            Aster
          </Label>
        </View>
        <View
          className="onboarding-wizard-cluster"
          orientation="horizontal"
          align="center"
          gap="md"
          padding={false}
        >
          <Button emphasis="ghost-secondary" size="md" type="button">
            Log out
          </Button>
          <Avatar
            role="img"
            aria-label="Mira Chen"
            alt="Mira Chen"
            fallback="MC"
          />
        </View>
      </View>

      <View
        className="onboarding-wizard-stage"
        align="center"
        justify="center"
        padding={false}
      >
        <Panel
          className="onboarding-wizard-panel"
          depth="1"
          border="border"
          padding={false}
          gap="none"
          aria-labelledby={titleId}
          role="form"
        >
          <View className="onboarding-wizard-sidebar" padding={false}>
            <ol
              role="list"
              aria-label="Onboarding steps"
              className="onboarding-wizard-steps"
            >
              {steps.map(({ title, status }) => (
                <ListItem
                  as="li"
                  key={title}
                  aria-current={status === "current" ? "step" : undefined}
                  aria-label={`${title}, ${status}`}
                  className="onboarding-wizard-step"
                  padding={false}
                  emphasis={
                    status === "upcoming"
                      ? "ghost-tertiary"
                      : status === "complete"
                        ? "ghost-secondary"
                        : "ghost-primary"
                  }
                  title={<Label title={status === "current"}>{title}</Label>}
                  childrenStart={
                    <Indicator
                      className={`onboarding-wizard-dot-${status}`}
                      color={status === "complete" ? "success" : undefined}
                      size="md"
                    />
                  }
                />
              ))}
            </ol>
          </View>

          <View gap="none" padding={false}>
            <View
              className="onboarding-wizard-content"
              gap="2xl"
              padding={false}
            >
              <View gap="sm" padding={false}>
                <Label size="sm" emphasis="ghost-secondary">
                  Step 3 of 5
                </Label>
                <Heading
                  size="2xl"
                  padding={false}
                  title={
                    <Label as="h1" id={titleId} title>
                      How will you use your workspace?
                    </Label>
                  }
                  subtitle="Select all that apply to your team"
                />
              </View>

              <View
                role="group"
                aria-label="Workspace goals"
                className="onboarding-wizard-choices"
                gap="md"
                padding={false}
              >
                {choices.map(({ title, description, checked }, index) => (
                  <Checkbox
                    aria-label={title}
                    aria-describedby={`${titleId}-choice-${index}`}
                    className="onboarding-wizard-choice"
                    key={title}
                    size="xl"
                    checked={checked}
                    readOnly
                  >
                    <Label title>{title}</Label>
                    <Label
                      id={`${titleId}-choice-${index}`}
                      className="onboarding-wizard-choice-description"
                      emphasis="ghost-secondary"
                      size="md"
                    >
                      {description}
                    </Label>
                  </Checkbox>
                ))}
              </View>
            </View>

            <View
              className="onboarding-wizard-actions"
              orientation="horizontal"
              justify="between"
              align="center"
              padding={false}
            >
              <Button emphasis="secondary" size="xl" type="button">
                <ArrowLeft aria-hidden="true" size={16} />
                Previous
              </Button>
              <Button emphasis="primary" size="xl" type="button">
                Next
                <ArrowRight aria-hidden="true" size={16} />
              </Button>
            </View>
          </View>
        </Panel>
      </View>

      <View
        role="contentinfo"
        className="onboarding-wizard-footer"
        align="center"
        padding={false}
      >
        <Label size="sm" emphasis="ghost-secondary">
          © 2026 Aster
        </Label>
      </View>
    </Panel>
  );
}
