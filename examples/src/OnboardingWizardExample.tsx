import {
  Avatar,
  Button,
  Checkbox,
  CheckboxGroup,
  Heading,
  Indicator,
  Label,
  ListItem,
  Panel,
  View,
} from "density-ui/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  Kanban,
  Layers,
  MessageSquare,
  Target,
  Zap,
} from "lucide-react";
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
    icon: Kanban,
  },
  {
    title: "Share knowledge",
    description: "Give your team one place for docs and decisions.",
    icon: BookOpen,
  },
  {
    title: "Track team goals",
    description: "Set shared goals and see how they’re progressing.",
    icon: Target,
  },
  {
    title: "Coordinate schedules",
    description: "Keep milestones and team events on a shared calendar.",
    icon: CalendarDays,
  },
  {
    title: "Discuss work",
    description: "Keep feedback and conversations close to the work.",
    icon: MessageSquare,
  },
  {
    title: "Report on progress",
    description: "Share status updates and spot trends across projects.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Automate routine work",
    description: "Save time on recurring tasks and reminders.",
    icon: Zap,
  },
];

const selectedChoices = ["Manage projects", "Share knowledge"];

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

              <CheckboxGroup
                aria-label="Workspace goals"
                className="onboarding-wizard-choices"
                value={selectedChoices}
                card
              >
                {choices.map(({ title, description, icon: Icon }, index) => (
                  <Checkbox
                    aria-label={title}
                    aria-describedby={`${titleId}-choice-${index}`}
                    key={title}
                    size="xl"
                    value={title}
                    readOnly
                  >
                    <span className="onboarding-wizard-choice-content">
                      <Icon
                        aria-hidden="true"
                        className="onboarding-wizard-choice-icon"
                        size={20}
                      />
                      <span>
                        <Label title>{title}</Label>
                        <Label
                          id={`${titleId}-choice-${index}`}
                          className="onboarding-wizard-choice-description"
                          emphasis="ghost-secondary"
                          size="md"
                        >
                          {description}
                        </Label>
                      </span>
                    </span>
                  </Checkbox>
                ))}
              </CheckboxGroup>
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
