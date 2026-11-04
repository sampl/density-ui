import {
  Avatar,
  Breadcrumb,
  Button,
  Content,
  Indicator,
  Input,
  Label,
  ListItem,
  Panel,
  ScrollArea,
  Separator,
  Toolbar,
  Tree,
  View,
  type TreeItem,
} from "density-ui/react";
import {
  Bell,
  Calendar,
  CircleHelp,
  Ellipsis,
  MessageCircle,
  PanelLeft,
  Settings,
  Share2,
  Star,
} from "lucide-react";
import "./company-wiki.css";

const onboardingTitle = "New hire onboarding";
const onboardingId = "new-hire-onboarding";
const miraAvatar =
  "https://images.unsplash.com/photo-1758600587833-c07c5bda5c70?auto=format&fit=crop&crop=faces&w=96&h=96&q=80";
const jordanAvatar =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80";
const expandedPages = ["company", "people", "getting-started", "engineering"];
const principlesEmoji = "🧭";
const directoryEmoji = "📇";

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
      page("incident-response", "Incident response", "🚨"),
    ],
  },
];

export default function CompanyWikiExample() {
  return (
    <View className="company-wiki-preview" padding={false}>
      <Panel
        aria-label="Company wiki example"
        border="border"
        className="company-wiki"
        gap="none"
        padding={false}
      >
        <Panel
          role="complementary"
          aria-label="Wiki sidebar"
          className="company-wiki-sidebar"
          depth="2"
          gap="none"
          padding={false}
        >
          <View
            className="company-wiki-sidebar-inner"
            gap="none"
            padding={false}
          >
            <View className="company-wiki-sidebar-pages" gap="lg">
              <View
                orientation="horizontal"
                align="center"
                justify="between"
                gap="sm"
                padding={false}
              >
                <Label size="sm" title>
                  Company handbook
                </Label>
                <span className="company-wiki-sidebar-actions">
                  <Button
                    aria-label="Calendar"
                    emphasis="ghost-secondary"
                    size="sm"
                    square
                  >
                    <Calendar aria-hidden="true" size={16} />
                  </Button>
                  <Button
                    aria-label="Chat"
                    emphasis="ghost-secondary"
                    size="sm"
                    square
                  >
                    <MessageCircle aria-hidden="true" size={16} />
                  </Button>
                  <Button
                    aria-label="Notifications, unread"
                    className="company-wiki-notifications"
                    emphasis="ghost-secondary"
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
                </span>
              </View>
              <View
                className="company-wiki-search-and-favorites"
                padding={false}
              >
                <Input
                  type="search"
                  aria-label="Search wiki"
                  placeholder="Search wiki…"
                  emphasis="secondary"
                  value=""
                  readOnly
                />
                <View
                  role="group"
                  aria-label="Favorites"
                  gap="sm"
                  padding={false}
                >
                  <Label size="xs" title emphasis="ghost-secondary">
                    Favorites
                  </Label>
                  <View gap="none" padding={false}>
                    <ListItem
                      as="div"
                      title="Operating principles"
                      size="sm"
                      childrenStart={wikiIcon(principlesEmoji)}
                    />
                    <ListItem
                      as="div"
                      title="Team directory"
                      size="sm"
                      childrenStart={wikiIcon(directoryEmoji)}
                    />
                  </View>
                </View>
              </View>
              <Separator className="company-wiki-favorites-divider" />
              <View gap="sm" padding={false}>
                <Label size="xs" title emphasis="ghost-secondary">
                  Pages
                </Label>
                <Tree
                  aria-label="Wiki pages"
                  items={wikiPages}
                  expandedIds={expandedPages}
                  selectedId={onboardingId}
                />
              </View>
            </View>
            <Separator />
            <View orientation="horizontal" align="center" justify="between">
              <View orientation="horizontal" align="center" padding={false}>
                <Avatar
                  aria-hidden="true"
                  alt=""
                  fallback="MC"
                  size="sm"
                  src={miraAvatar}
                />
                <Label>Mira Chen</Label>
              </View>
              <span className="company-wiki-sidebar-actions">
                <Button aria-label="Help" emphasis="ghost-tertiary" square>
                  <CircleHelp aria-hidden="true" size={16} />
                </Button>
                <Button aria-label="Settings" emphasis="ghost-tertiary" square>
                  <Settings aria-hidden="true" size={16} />
                </Button>
              </span>
            </View>
          </View>
        </Panel>
        <View
          className="company-wiki-main"
          role="main"
          gap="none"
          padding={false}
        >
          <Toolbar
            role="group"
            aria-label="Page toolbar"
            className="company-wiki-toolbar"
            size="sm"
            childrenStart={
              <>
                <Button
                  aria-label="Toggle sidebar"
                  emphasis="ghost-primary"
                  square
                >
                  <PanelLeft aria-hidden="true" size={14} strokeWidth={1.75} />
                </Button>
                <Breadcrumb
                  items={[
                    { label: "People" },
                    { label: "Getting started" },
                    { label: onboardingTitle },
                  ]}
                />
              </>
            }
            childrenEnd={
              <>
                <Label
                  className="company-wiki-edit-status"
                  emphasis="ghost-tertiary"
                >
                  Edited 1h ago
                </Label>
                <Button emphasis="ghost-secondary">Edit</Button>
                <Button emphasis="secondary">
                  <Share2 aria-hidden="true" size={14} />
                  Share
                </Button>
                <Button
                  aria-label="Add to favorites"
                  emphasis="ghost-secondary"
                  square
                >
                  <Star aria-hidden="true" size={14} />
                </Button>
                <Button
                  aria-label="More page actions"
                  emphasis="ghost-secondary"
                  square
                >
                  <Ellipsis aria-hidden="true" size={16} />
                </Button>
              </>
            }
          />
          <ScrollArea className="company-wiki-article-scroll">
            <Content
              aria-label={onboardingTitle}
              className="company-wiki-article"
              size="lg"
            >
              <span className="company-wiki-article-icon" aria-hidden="true">
                🙌
              </span>
              <h1>{onboardingTitle}</h1>
              <View
                orientation="horizontal"
                align="center"
                padding={false}
                wrap
              >
                <Avatar
                  aria-hidden="true"
                  alt=""
                  fallback="JL"
                  size="xs"
                  src={jordanAvatar}
                />
                <Label size="sm" emphasis="secondary">
                  Jordan Lee · People Operations
                </Label>
                <Label size="sm" emphasis="ghost-tertiary">
                  Updated <time dateTime="2026-10-28">Oct 28, 2026</time>
                </Label>
              </View>
              <hr />
              <p>
                Welcome to Aster! Use this guide to get set up, meet your team,
                and find the people who can help during your first week.
              </p>
              <h2>Your first day</h2>
              <ol>
                <li>
                  <strong>Set up your account.</strong> Sign in to your work
                  email and turn on two-factor authentication.
                </li>
                <li>
                  <strong>Meet your onboarding buddy.</strong> Bring any
                  questions about tools, team routines, or who to ask for help.
                </li>
                <li>
                  <strong>Check your calendar.</strong> Confirm your welcome
                  session and first meeting with your manager.
                </li>
              </ol>
              <h2>Your first week</h2>
              <p>
                Review your team’s working agreements and agree on a small first
                project with your manager. At the end of the week, set aside
                time with your buddy to talk through anything that still feels
                unclear.
              </p>
              <h2>Your first month</h2>
              <p>
                By the end of your first month, aim to finish a small piece of
                work and share what you learned with your team. Your manager can
                help you choose a project with a clear finish line and people
                you can ask for feedback along the way.
              </p>
              <ul>
                <li>
                  <strong>Follow a project from start to finish.</strong> Ask a
                  teammate to walk you through a recent decision, the work it
                  led to, and how the team checked the result.
                </li>
                <li>
                  <strong>Meet the people you’ll work with.</strong> Ask your
                  manager for two or three introductions outside your immediate
                  team. Find out when each person likes to be looped in.
                </li>
                <li>
                  <strong>Review your first month with your manager.</strong>{" "}
                  Bring one thing that went well, one open question, and an idea
                  for what you’d like to take on next.
                </li>
              </ul>
              <h2>Where to get help</h2>
              <p>
                Start with your onboarding buddy when you’re unsure who owns a
                question. These teams can help with common requests.
              </p>
              <ul>
                <li>
                  <strong>People Operations.</strong> Payroll, time off,
                  benefits, and updates to your employee details.
                </li>
                <li>
                  <strong>IT support.</strong> Device setup, account access, and
                  software requests. Include the tool name and the error message
                  if you have one.
                </li>
                <li>
                  <strong>Your manager.</strong> Priorities, feedback, and any
                  deadlines that need to move while you’re getting settled.
                </li>
              </ul>
              <h2>Before you wrap up onboarding</h2>
              <p>
                Check in with your buddy about anything you still need to get
                started. If a step in this guide was confusing or out of date,
                send People Operations the heading and a short note about what
                would have helped. They review feedback before the next group
                starts.
              </p>
            </Content>
          </ScrollArea>
        </View>
      </Panel>
    </View>
  );
}
