import { examplePortraits } from "../../examplePortraits";
import {
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Indicator,
  Text,
  Navigation,
  ScrollArea,
  Select,
  Stat,
  View,
  type IndicatorColor,
} from "density-ui/react";
import {
  Activity,
  Boxes,
  Bug,
  CalendarDays,
  CircleHelp,
  Code,
  Download,
  Ellipsis,
  GitPullRequest,
  Inbox,
  Kanban,
  Layers,
  ListChecks,
  MessageSquare,
  Package,
  Rocket,
  Server,
  Settings,
  Share2,
  Smartphone,
  SquareCheck,
  TriangleAlert,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useId, type CSSProperties } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { StudioMark } from "../StudioMark";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "../example-app-root.css";
import "./kanban-board.css";

const projects = {
  API: { name: "API gateway", icon: Server },
  MOB: { name: "Mobile app", icon: Smartphone },
  WEB: { name: "Developer portal", icon: Code },
  INF: { name: "Cloud infrastructure", icon: Boxes },
} as const;

const people = {
  MC: "Maya Chen",
  JL: "Jordan Lee",
  SR: "Sam Rivera",
  NP: "Nina Patel",
  AT: "Alex Taylor",
} as const;

const assigneePortraits = {
  MC: examplePortraits[0],
  JL: examplePortraits[3],
  SR: examplePortraits[9],
  NP: examplePortraits[4],
  AT: examplePortraits[1],
} as const;

const workflow = [
  { name: "Backlog" },
  { name: "In progress", color: "warning" },
  { name: "In review" },
  { name: "Done", color: "success" },
] satisfies {
  name: string;
  color?: IndicatorColor;
}[];

type Status = "Backlog" | "In progress" | "In review" | "Done";
type IssueType = "Feature" | "Bug" | "Task";
type Priority = "High" | "Normal" | "Low";
type Issue = {
  project: keyof typeof projects;
  number: number;
  title: string;
  description?: string;
  status: Status;
  type: IssueType;
  priority: Priority;
  points: number;
  owner?: keyof typeof people;
  comments?: number;
  blocked?: boolean;
};

const issues: Issue[] = [
  {
    project: "API",
    number: 184,
    title: "Add request signing for webhooks",
    description:
      "Sign outgoing webhook payloads with a timestamp and shared secret so receivers can verify the sender and reject replays.",
    status: "Backlog",
    type: "Feature",
    priority: "High",
    points: 5,
    owner: "MC",
    comments: 3,
  },
  {
    project: "MOB",
    number: 92,
    title: "Cache the activity feed offline",
    description:
      "Cache the last successful activity feed on device and show when it was updated if a refresh fails offline.",
    status: "Backlog",
    type: "Feature",
    priority: "Normal",
    points: 8,
    owner: "JL",
    comments: 2,
  },
  {
    project: "WEB",
    number: 126,
    title: "Audit focus order in search results",
    description:
      "Check keyboard navigation through filters, result links, and pagination. Move focus back to the results heading when a new page loads.",
    status: "Backlog",
    type: "Task",
    priority: "Normal",
    points: 3,
    owner: "NP",
  },
  {
    project: "INF",
    number: 63,
    title: "Document staging recovery steps",
    description:
      "Document how to restore the staging database from a snapshot, restart workers in order, and check the environment before reopening it to the team.",
    status: "Backlog",
    type: "Task",
    priority: "Low",
    points: 2,
  },
  {
    project: "API",
    number: 185,
    title: "Add a delivery history view for webhooks",
    status: "Backlog",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "MC",
    comments: 2,
  },
  {
    project: "MOB",
    number: 93,
    title: "Save favorite filters on device",
    status: "Backlog",
    type: "Feature",
    priority: "Normal",
    points: 3,
    owner: "JL",
    comments: 2,
  },
  {
    project: "WEB",
    number: 127,
    title: "Add dark-mode screenshots to the quickstart",
    status: "Backlog",
    type: "Task",
    priority: "Low",
    points: 2,
    owner: "NP",
  },
  {
    project: "INF",
    number: 64,
    title: "Track staging database disk growth",
    status: "Backlog",
    type: "Task",
    priority: "Normal",
    points: 3,
    owner: "AT",
    comments: 1,
  },
  {
    project: "API",
    number: 186,
    title: "Return a clear error for expired invite links",
    status: "Backlog",
    type: "Bug",
    priority: "Normal",
    points: 2,
    owner: "SR",
    comments: 3,
  },
  {
    project: "MOB",
    number: 94,
    title: "Keep the search query after returning from a result",
    status: "Backlog",
    type: "Bug",
    priority: "Normal",
    points: 3,
    owner: "JL",
    comments: 1,
  },
  {
    project: "WEB",
    number: 128,
    title: "Show which projects use each access token",
    status: "Backlog",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "NP",
    comments: 2,
  },
  {
    project: "INF",
    number: 65,
    title: "Archive old staging deployment logs",
    status: "Backlog",
    type: "Task",
    priority: "Low",
    points: 2,
  },
  {
    project: "API",
    number: 187,
    title: "Add cursor pagination to the audit log",
    status: "Backlog",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "SR",
    comments: 2,
  },
  {
    project: "MOB",
    number: 95,
    title: "Add a retry action for failed uploads",
    status: "Backlog",
    type: "Feature",
    priority: "High",
    points: 5,
    owner: "JL",
    comments: 4,
  },
  {
    project: "WEB",
    number: 129,
    title: "Restore scroll position when closing a guide",
    status: "Backlog",
    type: "Bug",
    priority: "Low",
    points: 2,
  },
  {
    project: "INF",
    number: 66,
    title: "Capture worker memory usage by queue",
    status: "Backlog",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "AT",
    comments: 3,
  },
  {
    project: "API",
    number: 188,
    title: "Reject requests with unsupported media types",
    status: "Backlog",
    type: "Bug",
    priority: "Normal",
    points: 3,
    owner: "MC",
    comments: 1,
  },
  {
    project: "MOB",
    number: 96,
    title: "Improve empty states for saved items",
    status: "Backlog",
    type: "Task",
    priority: "Low",
    points: 2,
  },
  {
    project: "WEB",
    number: 130,
    title: "Add examples for multipart file uploads",
    status: "Backlog",
    type: "Task",
    priority: "Normal",
    points: 3,
    owner: "NP",
    comments: 1,
  },
  {
    project: "INF",
    number: 67,
    title: "Separate preview and staging cache namespaces",
    status: "Backlog",
    type: "Task",
    priority: "Normal",
    points: 3,
    owner: "AT",
    comments: 2,
  },
  {
    project: "API",
    number: 189,
    title: "Include trace IDs in gateway error responses",
    status: "Backlog",
    type: "Feature",
    priority: "High",
    points: 3,
    owner: "SR",
    comments: 4,
  },
  {
    project: "MOB",
    number: 97,
    title: "Expose download progress in the attachment list",
    status: "Backlog",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "JL",
    comments: 2,
  },
  {
    project: "WEB",
    number: 131,
    title: "Fix wrapped code lines in narrow layouts",
    status: "Backlog",
    type: "Bug",
    priority: "Low",
    points: 2,
    owner: "NP",
  },
  {
    project: "INF",
    number: 68,
    title: "Publish a rollback checklist for service owners",
    status: "Backlog",
    type: "Task",
    priority: "Low",
    points: 2,
    comments: 1,
  },
  {
    project: "API",
    number: 177,
    title: "Retry failed payment events",
    description:
      "Retry temporary delivery failures with backoff. Keep the original event ID on each attempt so a retry cannot apply the same payment twice.",
    status: "In progress",
    type: "Bug",
    priority: "High",
    points: 5,
    owner: "SR",
    comments: 6,
    blocked: true,
  },
  {
    project: "WEB",
    number: 119,
    title: "Show usage by API key",
    description:
      "Break down request totals and errors by API key for the selected date range. Keep revoked keys visible in historical reports.",
    status: "In progress",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "MC",
    comments: 4,
  },
  {
    project: "MOB",
    number: 87,
    title: "Fix notification badge sync",
    description:
      "Refresh the unread count after returning to the app. Reconcile it with the server after marking an item read on another device.",
    status: "In progress",
    type: "Bug",
    priority: "High",
    points: 3,
    owner: "JL",
    comments: 2,
  },
  {
    project: "INF",
    number: 58,
    title: "Rotate staging deploy keys",
    description:
      "Add the replacement keys to staging, verify a deployment with them, then revoke the old keys and record the rotation date.",
    status: "In progress",
    type: "Task",
    priority: "Normal",
    points: 2,
    owner: "AT",
  },
  {
    project: "MOB",
    number: 88,
    title: "Fix duplicate push notifications after reconnect",
    status: "In progress",
    type: "Bug",
    priority: "High",
    points: 3,
    owner: "JL",
    comments: 5,
  },
  {
    project: "API",
    number: 178,
    title: "Return validation errors for each invalid field",
    status: "In progress",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "MC",
    comments: 3,
  },
  {
    project: "INF",
    number: 59,
    title: "Add a health check for backup workers",
    status: "In progress",
    type: "Task",
    priority: "Normal",
    points: 3,
    owner: "AT",
    comments: 2,
  },
  {
    project: "INF",
    number: 55,
    title: "Add alerts for queue lag",
    description:
      "Alert on the age of the oldest unprocessed message after a sustained delay. Include the queue name and a link to its worker dashboard.",
    status: "In review",
    type: "Feature",
    priority: "High",
    points: 3,
    owner: "AT",
    comments: 5,
  },
  {
    project: "WEB",
    number: 114,
    title: "Publish SDK migration guide",
    description:
      "Document the renamed methods and changed defaults. Include before-and-after examples for authentication, pagination, and error handling.",
    status: "In review",
    type: "Task",
    priority: "Normal",
    points: 3,
    owner: "NP",
    comments: 3,
  },
  {
    project: "API",
    number: 169,
    title: "Return rate limit reset headers",
    description:
      "Return the next reset time on normal and rate-limited responses. Verify the value comes from the same window used to count requests.",
    status: "In review",
    type: "Feature",
    priority: "Normal",
    points: 2,
    owner: "SR",
    comments: 2,
  },
  {
    project: "WEB",
    number: 115,
    title: "Document retry behavior for SDK requests",
    status: "In review",
    type: "Task",
    priority: "Normal",
    points: 2,
    owner: "NP",
    comments: 3,
  },
  {
    project: "MOB",
    number: 84,
    title: "Keep the selected tab when opening a link",
    status: "In review",
    type: "Bug",
    priority: "Normal",
    points: 3,
    owner: "JL",
    comments: 4,
  },
  {
    project: "API",
    number: 170,
    title: "Expose the next page cursor in list responses",
    status: "In review",
    type: "Feature",
    priority: "Normal",
    points: 3,
    owner: "SR",
    comments: 2,
  },
  {
    project: "INF",
    number: 56,
    title: "Send deployment annotations to the metrics dashboard",
    status: "In review",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "AT",
    comments: 3,
  },
  {
    project: "WEB",
    number: 116,
    title: "Fix expired token labels on the settings page",
    status: "In review",
    type: "Bug",
    priority: "Low",
    points: 2,
    owner: "NP",
    comments: 1,
  },
  {
    project: "MOB",
    number: 83,
    title: "Restore drafts after sign-in",
    description:
      "Keep the current draft through the sign-in redirect and restore it after authentication. Clear the saved copy only after submission succeeds.",
    status: "Done",
    type: "Bug",
    priority: "High",
    points: 5,
    owner: "JL",
    comments: 4,
  },
  {
    project: "API",
    number: 165,
    title: "Trim duplicate audit events",
    description:
      "Deduplicate repeated deliveries by event ID before writing the audit record. Preserve separate events when the same action is performed twice.",
    status: "Done",
    type: "Bug",
    priority: "Normal",
    points: 3,
    owner: "SR",
    comments: 1,
  },
  {
    project: "WEB",
    number: 107,
    title: "Ship new API token settings",
    description:
      "Add a settings screen for viewing token scopes and expiration dates, creating new tokens, and revoking old ones. Reveal a token’s secret only at creation.",
    status: "Done",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "NP",
    comments: 6,
  },
  {
    project: "INF",
    number: 49,
    title: "Enable nightly restore checks",
    description:
      "Restore the latest backup into a disposable database each night, verify that key records can be read, and alert the team if a step fails.",
    status: "Done",
    type: "Task",
    priority: "Low",
    points: 2,
    owner: "AT",
  },
  {
    project: "API",
    number: 164,
    title: "Return retry guidance with rate-limit errors",
    status: "Done",
    type: "Feature",
    priority: "Normal",
    points: 3,
    owner: "SR",
    comments: 2,
  },
  {
    project: "MOB",
    number: 82,
    title: "Keep search text when switching tabs",
    status: "Done",
    type: "Bug",
    priority: "Normal",
    points: 2,
    owner: "JL",
    comments: 2,
  },
  {
    project: "WEB",
    number: 106,
    title: "Update examples for cursor pagination",
    status: "Done",
    type: "Task",
    priority: "Low",
    points: 2,
    owner: "NP",
    comments: 1,
  },
  {
    project: "INF",
    number: 48,
    title: "Add a dashboard for backup duration",
    status: "Done",
    type: "Feature",
    priority: "Normal",
    points: 3,
    owner: "AT",
    comments: 2,
  },
  {
    project: "API",
    number: 163,
    title: "Include a request ID in error responses",
    status: "Done",
    type: "Feature",
    priority: "Normal",
    points: 3,
    owner: "MC",
    comments: 3,
  },
  {
    project: "MOB",
    number: 81,
    title: "Fix a blank screen when reopening notifications",
    status: "Done",
    type: "Bug",
    priority: "High",
    points: 5,
    owner: "JL",
    comments: 4,
  },
  {
    project: "WEB",
    number: 105,
    title: "Add a filter for archived API versions",
    status: "Done",
    type: "Feature",
    priority: "Normal",
    points: 3,
    owner: "NP",
    comments: 2,
  },
  {
    project: "INF",
    number: 47,
    title: "Remove retired worker pools from monitoring",
    status: "Done",
    type: "Task",
    priority: "Low",
    points: 2,
    owner: "AT",
  },
  {
    project: "API",
    number: 162,
    title: "Fix empty page tokens on the final result page",
    status: "Done",
    type: "Bug",
    priority: "Normal",
    points: 2,
    owner: "SR",
    comments: 2,
  },
  {
    project: "MOB",
    number: 80,
    title: "Show when downloads are waiting for Wi-Fi",
    status: "Done",
    type: "Feature",
    priority: "Normal",
    points: 5,
    owner: "JL",
    comments: 3,
  },
  {
    project: "WEB",
    number: 104,
    title: "Fix missing headings in generated guides",
    status: "Done",
    type: "Bug",
    priority: "Normal",
    points: 2,
    owner: "NP",
    comments: 2,
  },
  {
    project: "INF",
    number: 46,
    title: "Record deployment duration by environment",
    status: "Done",
    type: "Feature",
    priority: "Normal",
    points: 3,
    owner: "AT",
    comments: 2,
  },
  {
    project: "API",
    number: 161,
    title: "Document maximum request sizes",
    status: "Done",
    type: "Task",
    priority: "Low",
    points: 2,
    owner: "MC",
  },
  {
    project: "MOB",
    number: 79,
    title: "Add screen reader labels to file actions",
    status: "Done",
    type: "Task",
    priority: "Normal",
    points: 3,
    owner: "JL",
    comments: 1,
  },
  {
    project: "WEB",
    number: 103,
    title: "Show the current scope in API key examples",
    status: "Done",
    type: "Feature",
    priority: "Normal",
    points: 3,
    owner: "NP",
    comments: 3,
  },
  {
    project: "INF",
    number: 45,
    title: "Fix duplicate alerts after worker restarts",
    status: "Done",
    type: "Bug",
    priority: "High",
    points: 5,
    owner: "AT",
    comments: 5,
  },
  {
    project: "API",
    number: 160,
    title: "Include version headers on status responses",
    status: "Done",
    type: "Task",
    priority: "Low",
    points: 2,
    owner: "MC",
    comments: 1,
  },
  {
    project: "MOB",
    number: 78,
    title: "Fix text clipping in the account switcher",
    status: "Done",
    type: "Bug",
    priority: "Normal",
    points: 2,
    owner: "JL",
    comments: 1,
  },
  {
    project: "WEB",
    number: 102,
    title: "Add links between related API guides",
    status: "Done",
    type: "Task",
    priority: "Low",
    points: 2,
    owner: "NP",
  },
  {
    project: "INF",
    number: 44,
    title: "Document staging alert ownership",
    status: "Done",
    type: "Task",
    priority: "Low",
    points: 2,
    owner: "AT",
    comments: 1,
  },
];

type SidebarItem = {
  name: string;
  icon: LucideIcon;
  count?: number;
  active?: boolean;
};

const sidebarGroups: { name: string; items: SidebarItem[] }[] = [
  {
    name: "Workspace",
    items: [
      { name: "Inbox", icon: Inbox, count: 4 },
      { name: "My issues", icon: SquareCheck, count: 6 },
      { name: "Activity", icon: Activity },
    ],
  },
  {
    name: "Engineering",
    items: [
      { name: "Board", icon: Kanban, active: true },
      { name: "All issues", icon: ListChecks },
      { name: "Cycles", icon: CalendarDays },
      { name: "Roadmap", icon: Layers },
      { name: "Releases", icon: Rocket },
      { name: "Pull requests", icon: GitPullRequest, count: 3 },
    ],
  },
  {
    name: "Projects",
    items: Object.values(projects).map((project) => ({
      ...project,
      count: issues.filter((issue) => projects[issue.project] === project)
        .length,
    })),
  },
  {
    name: "Resources",
    items: [{ name: "Team members", icon: Users }],
  },
];

const sidebarFooterItems: SidebarItem[] = [
  { name: "Help center", icon: CircleHelp },
  { name: "Settings", icon: Settings },
];

const typeIcons = { Bug, Feature: Package, Task: SquareCheck };
const priorities = ["High", "Normal", "Low"] satisfies Priority[];
type Column = (typeof workflow)[number];

const filters = [
  {
    label: "Project",
    options: Object.values(projects).map(({ name }) => name),
  },
  { label: "Type", options: Object.keys(typeIcons) },
  { label: "Priority", options: priorities },
  { label: "Assignee", options: [...Object.values(people), "Unassigned"] },
];

function BoardFilters() {
  const completed = issues.filter((issue) => issue.status === "Done").length;
  const blocked = issues.filter((issue) => issue.blocked).length;

  return (
    <View orientation="horizontal" align="center" gap="sm" wrap padding="lg">
      <View
        className="kanban-filter-controls"
        role="toolbar"
        aria-label="Board filters"
        orientation="horizontal"
        align="center"
        gap="xs"
        wrap
        padding="none"
      >
        {filters.map(({ label, options }) => (
          <Select
            key={label}
            value="all"
            items={[
              { value: "all", title: label },
              ...options.map((option) => ({ value: option, title: option })),
            ]}
            appearance="ghost"
            emphasis="tertiary"
          />
        ))}
      </View>
      <View
        flex="grow"
        width="auto"
        role="group"
        aria-label="Board summary"
        orientation="horizontal"
        align="center"
        justify="end"
        wrap
        gap="xs"
        padding="none"
      >
        <Badge emphasis="tertiary" appearance="outline">
          <CalendarDays aria-hidden="true" />
          Cycle 18 · Nov 2–13
        </Badge>
        <Badge emphasis="secondary">{issues.length} issues</Badge>
        <Badge color="success" emphasis="secondary">
          {completed} done
        </Badge>
        <Badge color="destructive" emphasis="secondary">
          {blocked} blocked
        </Badge>
      </View>
    </View>
  );
}

function SidebarItems({
  items,
  label,
}: {
  items: SidebarItem[];
  label: string;
}) {
  return (
    <Navigation
      aria-label={label}
      className="kanban-sidebar-item"
      orientation="vertical"
      size="sm"
      padding="lg"
      activeId={items.find((item) => item.active)?.name ?? ""}
      items={items.map(({ name, icon: ItemIcon, count }) => ({
        id: name,
        label: name,
        childrenStart: <ItemIcon aria-hidden="true" />,
        childrenEnd: count !== undefined && (
          <Badge size="xs" emphasis="secondary">
            {count}
          </Badge>
        ),
      }))}
    />
  );
}

function WorkspaceSidebar({ id }: { id: string }) {
  return (
    <View
      border="none"
      depth={1}
      role="complementary"
      id={id}
      aria-label="Project workspace"
      className="kanban-sidebar"
      gap="sm"
      padding="none"
    >
      <View padding="md" orientation="horizontal" align="center" size="md">
        <StudioMark label="Relay" />
      </View>
      <View flex="fill" scroll gap="none">
        <View padding="md" gap="3xl">
          {sidebarGroups.map(({ name, items }) => (
            <View
              key={name}
              padding="none"
              gap="sm"
              role="group"
              aria-label={name}
            >
              <Text size="xs" title emphasis="tertiary">
                {name}
              </Text>
              <SidebarItems items={items} label={name} />
            </View>
          ))}
        </View>
      </View>
      <View padding="md" role="group" aria-label="Sidebar footer" gap="none">
        <SidebarItems items={sidebarFooterItems} label="Workspace help" />
      </View>
    </View>
  );
}

function IssueCard({ issue }: { issue: Issue }) {
  const titleId = useId();
  const issueId = `${issue.project}-${issue.number}`;
  const assignee = issue.owner ? people[issue.owner] : "Unassigned";
  const TypeIcon = typeIcons[issue.type];

  return (
    <View
      padding="md"
      radius="sm"
      className="kanban-card"
      role="article"
      aria-labelledby={titleId}
      depth={1}
      gap="lg"
    >
      <View gap="sm" padding="none">
        <View
          orientation="horizontal"
          align="center"
          justify="between"
          padding="none"
        >
          <View
            orientation="horizontal"
            align="center"
            gap="2xs"
            padding="none"
          >
            <Stat size="xs" emphasis="secondary" value={issueId} monospace />
            {issue.priority === "High" && (
              <TriangleAlert
                color="var(--dn-color-yellow)"
                role="img"
                aria-label="High priority"
              />
            )}
          </View>
          <Badge
            size="xs"
            emphasis="secondary"
            role="img"
            aria-label={issue.type}
            childrenStart={<TypeIcon aria-hidden="true" />}
          />
        </View>
        <Text as="h3" title id={titleId}>
          {issue.title}
        </Text>
      </View>
      <View
        orientation="horizontal"
        align="center"
        justify="end"
        gap="2xs"
        padding="none"
      >
        <View
          className="kanban-card-meta"
          orientation="horizontal"
          align="center"
          gap="2xs"
          padding="none"
        >
          <Text size="xs" emphasis="tertiary">
            {issue.points} pts
          </Text>
          {issue.comments !== undefined && (
            <Badge
              size="xs"
              appearance="ghost"
              emphasis="tertiary"
              aria-label={`${issue.comments} comments`}
            >
              <MessageSquare aria-hidden="true" />
              {issue.comments}
            </Badge>
          )}
          <Avatar
            size="2xs"
            role="img"
            aria-label={assignee}
            title={assignee}
            alt=""
            fallback={issue.owner ?? "–"}
            src={issue.owner ? assigneePortraits[issue.owner].src : undefined}
          />
        </View>
      </View>
    </View>
  );
}

function BoardColumn({ column, cards }: { column: Column; cards: Issue[] }) {
  const titleId = useId();
  const points = cards.reduce((sum, card) => sum + card.points, 0);
  return (
    <View
      role="region"
      aria-labelledby={titleId}
      radius="sm"
      className="kanban-column"
      depth={-1}
      gap="none"
      padding="none"
    >
      <View padding="md" orientation="horizontal" align="center">
        <Indicator size="sm" color={column.color} />
        <Text as="h2" title id={titleId}>
          {column.name}
        </Text>
        <Badge size="xs" emphasis="secondary">
          {cards.length}
        </Badge>
      </View>
      <View flex="fill" gap="none">
        <ScrollArea className="kanban-scroll-area" showFades fadeDepth={-1}>
          <View padding="md" gap="sm">
            {cards.map((card) => (
              <IssueCard key={`${card.project}-${card.number}`} issue={card} />
            ))}
          </View>
        </ScrollArea>
      </View>
      <View
        padding="md"
        role="group"
        aria-label="Column totals"
        orientation="horizontal"
        justify="between"
      >
        <Text size="xs" emphasis="tertiary">
          {cards.length} issues
        </Text>
        <Text size="xs" emphasis="tertiary">
          {points} points
        </Text>
      </View>
    </View>
  );
}

export default function KanbanBoardExample() {
  const sidebarId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes("kanban-board");
  const sidebarWidth = paneSizes.sidebar;
  return (
    <View
      aria-label="Software project Kanban example"
      className="example-app-root kanban-example"
      overflow="auto"
      // eslint-disable-next-line examples/no-raw-styles -- Pass the saved sidebar width to the responsive board grid.
      style={
        {
          "--kanban-sidebar-track":
            sidebarWidth === undefined
              ? undefined
              : `clamp(9rem, ${sidebarWidth}px, calc(100% - 20rem - 1px))`,
        } as CSSProperties
      }
      depth={0}
      border="border"
      gap="none"
      orientation="horizontal"
      padding="none"
      size="sm"
    >
      <WorkspaceSidebar id={sidebarId} />
      <ExampleResizeRail
        label="Resize project sidebar"
        controls={sidebarId}
        orientation="vertical"
        controlledSide="before"
        minRem={9}
        otherMinRem={20}
        onResize={(size) => setPaneSize("sidebar", size)}
      />
      <View
        border="none"
        role="region"
        aria-label="Engineering board"
        flex="fill"
        depth={0}
        gap="none"
        padding="none"
      >
        <View
          className="kanban-intro"
          border="block-end"
          orientation="horizontal"
          align="center"
          justify="between"
          wrap
          padding="lg"
        >
          <Breadcrumb
            emphasis="secondary"
            size="lg"
            items={[
              { label: "Engineering" },
              { label: "Issue tracking" },
              { label: "Engineering board" },
            ]}
          />
          <View
            role="group"
            aria-label="Board actions"
            flex="grow"
            width="auto"
            justify="end"
            orientation="horizontal"
            align="center"
            gap="xs"
            wrap
            padding="none"
          >
            <Button emphasis="secondary">
              <Share2 aria-hidden="true" />
              Share
            </Button>
            <Button emphasis="secondary">
              <Download aria-hidden="true" />
              Export
            </Button>
            <Button aria-label="More actions" emphasis="secondary" square>
              <Ellipsis aria-hidden="true" />
            </Button>
          </View>
        </View>
        <View depth={-1} flex="fill" gap="none" padding="none">
          <BoardFilters />
          <View
            flex="fill"
            orientation="horizontal"
            gap="none"
            className="kanban-board-scroll"
          >
            <ScrollArea
              className="kanban-scroll-area"
              orientation="horizontal"
              showFades
              fadeDepth={-1}
            >
              <View
                role="group"
                aria-label="Issue board"
                className="kanban-board"
                rows={["fill"]}
                height="full"
                padding="lg"
                layout="grid"
                gap="xs"
              >
                {workflow.map((column) => (
                  <BoardColumn
                    key={column.name}
                    column={column}
                    cards={issues.filter(
                      (issue) => issue.status === column.name,
                    )}
                  />
                ))}
              </View>
            </ScrollArea>
          </View>
        </View>
      </View>
    </View>
  );
}
