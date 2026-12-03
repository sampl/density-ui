import { examplePortraits } from "../../examplePortraits";
import {
  Avatar,
  Button,
  CheckboxCards,
  Heading,
  Indicator,
  Text,
  List,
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
import { useId, useState } from "react";
import "../example-app-root.css";
import "./onboarding-wizard.css";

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

export default function OnboardingWizardExample() {
  const titleId = useId();
  const [selectedChoices, setSelectedChoices] = useState([
    "Manage projects",
    "Share knowledge",
  ]);

  return (
    <View
      role="region"
      aria-label="Onboarding wizard example"
      className="example-app-root onboarding-wizard"
      overflow="auto"
      depth={0}
      border="border"
      padding="none"
      gap="none"
    >
      <View
        role="banner"
        className="onboarding-wizard-top"
        orientation="horizontal"
        align="center"
        justify="between"
        padding="none"
      >
        <View
          flex="fixed"
          width="auto"
          orientation="horizontal"
          align="center"
          gap="sm"
          padding="none"
        >
          <Layers aria-hidden="true" size={24} strokeWidth={1.75} />
          <Text size="xl" title>
            Aster
          </Text>
        </View>
        <Avatar
          role="img"
          aria-label="Mira Chen"
          alt="Mira Chen"
          src={examplePortraits[0].src}
          fallback="MC"
        />
      </View>

      <View
        className="onboarding-wizard-stage"
        align="center"
        justify="center"
        padding="none"
      >
        <View
          layout="grid"
          radius="2xl"
          className="onboarding-wizard-panel"
          depth={1}
          border="border"
          padding="none"
          gap="none"
          aria-labelledby={titleId}
          role="form"
        >
          <View
            className="onboarding-wizard-sidebar"
            border="inline-end"
            padding="none"
          >
            <List
              ordered
              aria-label="Onboarding steps"
              className="onboarding-wizard-steps"
              items={steps.map(({ title, status }) => ({
                id: title,
                "aria-current": status === "current" ? "step" : undefined,
                "aria-label": `${title}, ${status}`,
                className: "onboarding-wizard-step",
                padding: "none",
                emphasis:
                  status === "upcoming"
                    ? "tertiary"
                    : status === "complete"
                      ? "secondary"
                      : "primary",
                title: <Text title={status === "current"}>{title}</Text>,
                childrenStart: (
                  <Indicator
                    className={`onboarding-wizard-dot-${status}`}
                    color={status === "complete" ? "success" : undefined}
                    size="md"
                  />
                ),
              }))}
            />
          </View>

          <View gap="none" padding="none">
            <View
              className="onboarding-wizard-content"
              gap="3xl"
              padding="none"
            >
              <View gap="sm" padding="none">
                <Text size="sm" emphasis="secondary">
                  Step 3 of 5
                </Text>
                <Heading
                  size="2xl"
                  padding="none"
                  title={
                    <Text as="h1" id={titleId} title>
                      How will you use your workspace?
                    </Text>
                  }
                  subtitle="Select all that apply to your team"
                />
              </View>

              <CheckboxCards
                aria-label="Workspace goals"
                className="onboarding-wizard-choices"
                value={selectedChoices}
                onValueChange={setSelectedChoices}
                rows={4}
                size="md"
                showIndicator={false}
                items={choices.map(
                  ({ title, description, icon: Icon }, index) => ({
                    value: title,
                    "aria-label": title,
                    "aria-describedby": `${titleId}-choice-${index}`,
                    // A track with a zero minimum lets long descriptions wrap inside narrow cards.
                    content: (
                      <View
                        layout="grid"
                        columns={1}
                        align="start"
                        padding="none"
                      >
                        <View emphasis="secondary" gap="none" width="auto">
                          <Icon
                            aria-hidden="true"
                            className="onboarding-wizard-choice-icon"
                            size={32}
                          />
                        </View>
                        <Text as="div">
                          <Text title>{title}</Text>
                          <Text
                            id={`${titleId}-choice-${index}`}
                            as="div"
                            emphasis="secondary"
                            size="sm"
                          >
                            {description}
                          </Text>
                        </Text>
                      </View>
                    ),
                  }),
                )}
              />
            </View>

            <View
              border="block-start"
              className="onboarding-wizard-actions"
              orientation="horizontal"
              justify="between"
              align="center"
              padding="none"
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
        </View>
      </View>

      <View
        role="contentinfo"
        className="onboarding-wizard-footer"
        align="center"
        padding="lg"
      >
        <Text size="sm" emphasis="tertiary">
          © 2026 Aster
        </Text>
      </View>
    </View>
  );
}
