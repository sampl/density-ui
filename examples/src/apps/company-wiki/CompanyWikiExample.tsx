import { examplePortraits } from "../../examplePortraits";
import {
  Avatar,
  Breadcrumb,
  Button,
  Content,
  Indicator,
  Input,
  Text,
  List,
  ScrollArea,
  Separator,
  Tree,
  View,
  type TreeItem,
} from "density-ui/react";
import {
  Bell,
  Calendar,
  CircleHelp,
  Ellipsis,
  PanelLeft,
  Settings,
  Search,
  Share2,
  Star,
} from "lucide-react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import studioMark from "./studio-mark.svg?url";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "./company-wiki.css";
import { useId, type CSSProperties } from "react";
import "../example-app-root.css";

const onboardingTitle = "New hire onboarding";
const onboardingId = "new-hire-onboarding";
const expandedPages = [
  "company",
  "people",
  "getting-started",
  "engineering",
  "product",
  "design",
  "operations",
  "support",
];
const principlesEmoji = "🧭";
const directoryEmoji = "📇";
const roadmapEmoji = "🗺️";
const incidentEmoji = "🚨";

function wikiIcon(emoji: string) {
  return (
    <span className="company-wiki-page-icon" aria-hidden="true">
      {emoji}
    </span>
  );
}

function page(id: string, label: string, emoji: string): TreeItem {
  return {
    id,
    label,
    chevronPosition: "none",
    childrenStart: wikiIcon(emoji),
  };
}

const wikiPages: TreeItem[] = [
  {
    id: "company",
    label: "Company",
    chevronPosition: "none",
    childrenStart: wikiIcon("🏢"),
    children: [
      page("about", "About Aster", "📖"),
      page("principles", "Operating principles", principlesEmoji),
      page("company-calendar", "Company calendar", "📅"),
    ],
  },
  {
    id: "people",
    label: "People",
    chevronPosition: "none",
    childrenStart: wikiIcon("👥"),
    children: [
      {
        id: "getting-started",
        label: "Getting started",
        chevronPosition: "none",
        childrenStart: wikiIcon("📂"),
        children: [
          page(onboardingId, onboardingTitle, "🙌"),
          page("tools-and-access", "Tools and access", "🔑"),
        ],
      },
      page("team-directory", "Team directory", directoryEmoji),
      page("time-off", "Time off", "🌴"),
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    chevronPosition: "none",
    childrenStart: wikiIcon("💻"),
    children: [
      page("development-setup", "Development setup", "🛠️"),
      page("code-review", "Code review", "🔍"),
      page("incident-response", "Incident response", incidentEmoji),
    ],
  },
  {
    ...page("product", "Product", "📦"),
    children: [
      page("roadmap", "Product roadmap", roadmapEmoji),
      page("product-research", "Customer research", "🎤"),
      page("release-process", "Release process", "🚀"),
    ],
  },
  {
    ...page("design", "Design", "🎨"),
    children: [
      page("design-library", "Design library", "📚"),
      page("design-review", "Design review", "✏️"),
    ],
  },
  {
    ...page("operations", "Operations", "⚙️"),
    children: [
      page("equipment", "Equipment requests", "🖥️"),
      page("expenses", "Expenses and travel", "🧾"),
      page("security", "Security guidelines", "🔒"),
    ],
  },
  {
    ...page("support", "Customer support", "🎧"),
    children: [
      page("support-hours", "Support hours", "🕒"),
      page("escalation", "Escalation guide", "📞"),
    ],
  },
];

export default function CompanyWikiExample() {
  const sidebarId = useId();
  const [{ sidebar }, setPaneSize] = useExamplePaneSizes("company-wiki");
  return (
    <View
      aria-label="Company wiki example"
      className="example-app-root company-wiki"
      depth={0}
      border="border"
      gap="none"
      padding="none"
    >
      <View
        // eslint-disable-next-line examples/no-raw-styles -- Pass the saved sidebar width to the responsive workspace grid.
        style={
          {
            "--wiki-sidebar-width":
              sidebar === undefined ? undefined : `${sidebar}px`,
          } as CSSProperties
        }
        rows={["fill"]}
        overflow="auto"
        flex="grow"
        className="company-wiki-workspace"
        layout="grid"
        gap="none"
        padding="none"
      >
        <View
          border="none"
          role="complementary"
          id={sidebarId}
          aria-label="Wiki sidebar"
          className="company-wiki-sidebar"
          depth={-1}
          gap="none"
          padding="none"
        >
          <View
            padding="md"
            border="none"
            role="group"
            aria-label="Wiki sidebar header"
            flex="fixed"
            depth={-1}
            gap="lg"
          >
            <View
              orientation="horizontal"
              align="center"
              justify="between"
              gap="sm"
              padding="none"
            >
              <View flex="fill" padding="none" gap="none">
                <Input
                  type="search"
                  aria-label="Search wiki"
                  placeholder="Search wiki…"
                  emphasis="secondary"
                  size="sm"
                  childrenStart={<Search aria-hidden="true" size={14} />}
                  value=""
                  readOnly
                />
              </View>
              <View
                flex="fixed"
                gap="none"
                orientation="horizontal"
                padding="none"
                width="auto"
              >
                <Button
                  aria-label="Notifications, unread"
                  className="company-wiki-notifications"
                  appearance="ghost"
                  emphasis="tertiary"
                  size="sm"
                  square
                >
                  <Bell aria-hidden="true" size={16} />
                  <Indicator
                    className="company-wiki-notification-dot"
                    color="destructive"
                    size="2xs"
                  />
                </Button>
              </View>
            </View>
          </View>
          <ScrollArea
            showFades
            fadeDepth={-1}
            render={
              <View border="none" flex="grow" depth={-1} padding="none" />
            }
          >
            <View padding="md" gap="lg">
              <View role="group" aria-label="Favorites" gap="sm" padding="none">
                <Text size="xs" title emphasis="tertiary">
                  Favorites
                </Text>
                <List
                  size="sm"
                  items={[
                    {
                      id: "principles",
                      title: "Operating principles",
                      emphasis: "secondary",
                      childrenStart: wikiIcon(principlesEmoji),
                    },
                    {
                      id: "directory",
                      title: "Team directory",
                      emphasis: "secondary",
                      childrenStart: wikiIcon(directoryEmoji),
                    },
                    {
                      id: "roadmap",
                      title: "Product roadmap",
                      emphasis: "secondary",
                      childrenStart: wikiIcon(roadmapEmoji),
                    },
                    {
                      id: "incident-response",
                      title: "Incident response",
                      emphasis: "secondary",
                      childrenStart: wikiIcon(incidentEmoji),
                    },
                  ]}
                />
              </View>
              <Separator render={<View flex="fixed" />} />
              <View gap="sm" padding="none">
                <Text size="xs" title emphasis="tertiary">
                  Pages
                </Text>
                <Tree
                  aria-label="Wiki pages"
                  size="sm"
                  items={wikiPages}
                  expandedIds={expandedPages}
                  selectedId={onboardingId}
                  padding="lg"
                  emphasis="secondary"
                />
              </View>
            </View>
          </ScrollArea>
          <View
            border="none"
            role="group"
            aria-label="Wiki sidebar footer"
            flex="fixed"
            depth={-1}
            gap="none"
            padding="none"
          >
            <Separator />
            <View
              padding="md"
              orientation="horizontal"
              align="center"
              justify="between"
            >
              <Button appearance="ghost" emphasis="tertiary" size="sm">
                <Avatar
                  aria-hidden="true"
                  alt=""
                  fallback="A"
                  size="2xs"
                  src={studioMark}
                />
                Acme
              </Button>
              <View
                flex="fixed"
                gap="none"
                orientation="horizontal"
                padding="none"
                width="auto"
              >
                <Button
                  aria-label="Calendar"
                  appearance="ghost"
                  emphasis="tertiary"
                  square
                >
                  <Calendar aria-hidden="true" size={16} />
                </Button>
                <Button
                  aria-label="Help"
                  appearance="ghost"
                  emphasis="tertiary"
                  square
                >
                  <CircleHelp aria-hidden="true" size={16} />
                </Button>
                <Button
                  aria-label="Settings"
                  appearance="ghost"
                  emphasis="tertiary"
                  square
                >
                  <Settings aria-hidden="true" size={16} />
                </Button>
              </View>
            </View>
          </View>
        </View>
        <ExampleResizeRail
          label="Resize wiki sidebar"
          controls={sidebarId}
          orientation="vertical"
          controlledSide="before"
          minRem={12}
          otherMinRem={23}
          onResize={(width) => setPaneSize("sidebar", width)}
        />
        <View role="main" gap="none" padding="none">
          <View
            padding="md"
            role="group"
            aria-label="Page toolbar"
            flex="fixed"
            className="company-wiki-toolbar"
            size="sm"
            orientation="horizontal"
            align="center"
            justify="between"
            border="none"
            gap="xl"
          >
            <View
              orientation="horizontal"
              align="center"
              padding="none"
              gap="sm"
            >
              <Button
                aria-label="Toggle sidebar"
                appearance="ghost"
                emphasis="tertiary"
                size="sm"
                square
              >
                <PanelLeft aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
              <Breadcrumb
                items={[
                  { label: "People" },
                  { label: "Getting started" },
                  { label: onboardingTitle },
                ]}
              />
            </View>
            <View
              className="example-bar-group"
              orientation="horizontal"
              align="center"
              gap="md"
              padding="none"
            >
              <Text
                className="company-wiki-edit-status"
                emphasis="tertiary"
                wrap={false}
              >
                Edited 1h ago
              </Text>
              <Button appearance="ghost" emphasis="secondary">
                Edit
              </Button>
              <Button emphasis="secondary">
                <Share2 aria-hidden="true" size={14} />
                Share
              </Button>
              <Button
                aria-label="Add to favorites"
                appearance="ghost"
                emphasis="secondary"
                square
              >
                <Star aria-hidden="true" size={14} />
              </Button>
              <Button
                aria-label="More page actions"
                appearance="ghost"
                emphasis="secondary"
                square
              >
                <Ellipsis aria-hidden="true" size={16} />
              </Button>
            </View>
          </View>
          <View flex="grow" scroll gap="none">
            <View align="center" padding="none" gap="none">
              <View
                role="article"
                aria-label={onboardingTitle}
                className="company-wiki-article"
                size="lg"
                padding="none"
                gap="xl"
              >
                <View padding="none" gap="lg">
                  <Text
                    size="3xl"
                    className="company-wiki-article-emoji"
                    aria-hidden="true"
                  >
                    🙌
                  </Text>
                  <Content as={View}>
                    <h1>{onboardingTitle}</h1>
                  </Content>
                  <View
                    orientation="horizontal"
                    align="center"
                    padding="none"
                    wrap
                  >
                    <Avatar
                      aria-hidden="true"
                      alt=""
                      fallback="JL"
                      size="xs"
                      src={examplePortraits[3].src}
                    />
                    <Text size="sm" emphasis="secondary">
                      Jordan Lee · People Operations
                    </Text>
                    <Text size="sm" emphasis="tertiary">
                      Updated <time dateTime="2026-10-28">Oct 28, 2026</time>
                    </Text>
                  </View>
                </View>
                <Content as="div">
                  <p>
                    Welcome to Aster! Use this guide to get set up, meet your
                    team, and find the people who can help during your first
                    week.
                  </p>
                  <h2>Your first day</h2>
                  <p>
                    Set up your account - Sign in to your work email and turn on
                    two-factor authentication.
                  </p>
                  <p>
                    Meet your onboarding buddy - Bring any questions about
                    tools, team routines, or who to ask for help.
                  </p>
                  <p>
                    Check your calendar - Confirm your welcome session and first
                    meeting with your manager.
                  </p>
                  <h2>Your first week</h2>
                  <p>
                    Review your team’s working agreements and agree on a small
                    first project with your manager. At the end of the week, set
                    aside time with your buddy to talk through anything that
                    still feels unclear.
                  </p>
                  <h2>Your first month</h2>
                  <p>
                    By the end of your first month, aim to finish a small piece
                    of work and share what you learned with your team. Your
                    manager can help you choose a project with a clear finish
                    line and people you can ask for feedback along the way.
                  </p>
                  <p>
                    Follow a project from start to finish - Ask a teammate to
                    walk you through a recent decision, the work it led to, and
                    how the team checked the result.
                  </p>
                  <p>
                    Meet the people you’ll work with - Ask your manager for two
                    or three introductions outside your immediate team. Find out
                    when each person likes to be looped in.
                  </p>
                  <p>
                    Review your first month with your manager - Bring one thing
                    that went well, one open question, and an idea for what
                    you’d like to take on next.
                  </p>
                  <h2>Where to get help</h2>
                  <p>
                    Start with your onboarding buddy when you’re unsure who owns
                    a question. These teams can help with common requests.
                  </p>
                  <ul>
                    <li>
                      <strong>People Operations.</strong> Payroll, time off,
                      benefits, and updates to your employee details.
                    </li>
                    <li>
                      <strong>IT support.</strong> Device setup, account access,
                      and software requests. Include the tool name and the error
                      message if you have one.
                    </li>
                    <li>
                      <strong>Your manager.</strong> Priorities, feedback, and
                      any deadlines that need to move while you’re getting
                      settled.
                    </li>
                  </ul>
                  <h2>Before you wrap up onboarding</h2>
                  <p>
                    Check in with your buddy about anything you still need to
                    get started. If a step in this guide was confusing or out of
                    date, send People Operations the heading and a short note
                    about what would have helped. They review feedback before
                    the next group starts.
                  </p>
                </Content>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
