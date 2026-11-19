import {
  Accordion,
  Breadcrumb,
  Button,
  ButtonGroup,
  ChatInput,
  ChatMessage,
  Checkbox,
  Input,
  List,
  Text,
  Window,
  Tabs,
  Select,
  ScrollArea,
  Timeline,
  Tree,
  View,
  type ChatMessageAuthor,
  type TreeItem,
} from "density-ui/react";
import { Fragment, useId, useState } from "react";
import {
  Blocks,
  Bell,
  Bug,
  Check,
  CircleX,
  Copy,
  Columns2,
  Database,
  Ellipsis,
  Files,
  GitBranch,
  GitPullRequest,
  Maximize2,
  MessageSquare,
  PanelLeft,
  Plus,
  RefreshCw,
  Search,
  Settings,
  SplitSquareHorizontal,
  Terminal,
  Trash2,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import iconLicense from "../assets/ide/LICENSE?url&no-inline";
import astroIcon from "../assets/ide/astro.svg?url";
import cssIcon from "../assets/ide/css.svg?url";
import documentIcon from "../assets/ide/document.svg?url";
import folderIcon from "../assets/ide/folder-base.svg?url";
import componentsFolderIcon from "../assets/ide/folder-components.svg?url";
import sourceFolderIcon from "../assets/ide/folder-src.svg?url";
import javascriptIcon from "../assets/ide/javascript.svg?url";
import jsonIcon from "../assets/ide/json.svg?url";
import markdownIcon from "../assets/ide/markdown.svg?url";
import reactIcon from "../assets/ide/react.svg?url";
import typescriptIcon from "../assets/ide/typescript.svg?url";
import { ExampleContextMeter } from "./ExampleContextMeter";
import { ExampleResizeRail } from "./ExampleResizeRail";
import { exampleWorkspaceColumns } from "./exampleWorkspaceColumns";
import { useExamplePaneSizes } from "./useExamplePaneSizes";
import "./example-app-root.css";
import "./ide.css";

const navigationWidthRem = 3;
const filesMinWidthRem = 12;
const editorMinWidthRem = 26;
const agentMinWidthRem = 14;
const editorMinHeightRem = 8;
const terminalMinHeightRem = 6;

const fileIcons: Partial<Record<string, string>> = {
  astro: astroIcon,
  css: cssIcon,
  json: jsonIcon,
  md: markdownIcon,
  mjs: javascriptIcon,
  ts: typescriptIcon,
  tsx: reactIcon,
};

const folderIcons: Partial<Record<string, string>> = {
  components: componentsFolderIcon,
  src: sourceFolderIcon,
};

function FileIcon({
  name,
  folder = false,
}: {
  name: string;
  folder?: boolean;
}) {
  const source = folder
    ? (folderIcons[name] ?? folderIcon)
    : (fileIcons[name.split(".").pop() ?? ""] ?? documentIcon);

  return <img src={source} alt="" width={14} height={14} />;
}

const fileTreeItems = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "components",
        label: "components",
        children: [
          { id: "code-block", label: "CodeBlock.astro" },
          { id: "card-link", label: "CardLink.astro" },
          { id: "example-renderer", label: "ExampleRenderer.astro" },
          { id: "example-carousel", label: "ExampleCarousel.astro" },
          { id: "navigation", label: "Navigation.tsx" },
          { id: "theme-picker", label: "ThemePicker.tsx" },
          {
            id: "full-apps",
            label: "full-apps",
            children: [
              {
                id: "ide-example",
                label: "IdeExample.tsx",
                active: true,
              },
              { id: "metrics-dashboard", label: "MetricsDashboard.tsx" },
              { id: "content-dashboard", label: "ContentDashboard.tsx" },
              { id: "workspace-shell", label: "WorkspaceShell.tsx" },
              { id: "panels", label: "panels.tsx" },
              { id: "commit-list", label: "CommitList.tsx" },
              { id: "source-control-panel", label: "SourceControlPanel.tsx" },
              { id: "ide-styles", label: "ide.css" },
            ],
          },
        ],
      },
      {
        id: "layouts",
        label: "layouts",
        children: [
          { id: "site-layout", label: "SiteLayout.astro" },
          { id: "docs-layout", label: "DocsLayout.astro" },
          { id: "example-layout", label: "ExampleLayout.astro" },
        ],
      },
      {
        id: "pages",
        label: "pages",
        children: [
          { id: "examples", label: "examples.astro" },
          { id: "index", label: "index.astro" },
          { id: "changelog-page", label: "changelog.astro" },
          { id: "not-found", label: "404.astro" },
        ],
      },
      {
        id: "lib",
        label: "lib",
        children: [
          { id: "example-registry", label: "examples.ts" },
          { id: "package-checks", label: "usePackageChecks.ts" },
          { id: "search-index", label: "searchIndex.ts" },
          { id: "types", label: "types.ts" },
        ],
      },
      {
        id: "styles",
        label: "styles",
        children: [
          { id: "global-css", label: "global.css" },
          { id: "theme-css", label: "theme.css" },
        ],
      },
    ],
  },
  { id: "package", label: "package.json" },
  { id: "astro-config", label: "astro.config.mjs" },
  {
    id: "scripts",
    label: "scripts",
    children: [
      { id: "update-example-index", label: "update-example-index.ts" },
    ],
  },
  { id: "readme", label: "README.md" },
  { id: "changelog", label: "CHANGELOG.md" },
  { id: "typescript-config", label: "tsconfig.json" },
];

type FileTreeItem = Omit<TreeItem, "label" | "children"> & {
  label: string;
  children?: FileTreeItem[];
};

function withFileTreeIcons(items: FileTreeItem[]): TreeItem[] {
  return items.map((item) => {
    return {
      ...item,
      childrenStart: (
        <FileIcon name={item.label} folder={Boolean(item.children?.length)} />
      ),
      children: item.children ? withFileTreeIcons(item.children) : undefined,
    };
  });
}

const fileTreeItemsWithIcons = withFileTreeIcons(fileTreeItems);

const stagedChanges = [
  { file: "examples.ts" },
  { file: "MetricsDashboard.tsx" },
  { file: "IdeExample.tsx" },
  { file: "types.ts" },
  { file: "Navigation.tsx" },
  { file: "CommitList.tsx" },
  { file: "SourceControlPanel.tsx" },
  { file: "README.md" },
];

const unstagedChanges = [
  { file: "ContentDashboard.tsx" },
  { file: "theme.css" },
  { file: "package.json" },
  { file: "vite.config.ts" },
  { file: "density.config.ts" },
  { file: "CHANGELOG.md" },
  { file: "scripts/update-example-index.ts" },
];

const commitHistory = [
  { title: "Refine examples carousel", hash: "a7d3f9c", date: "Aug 12" },
  { title: "Add docs color toggle", hash: "c4b19e2", date: "Aug 11" },
  { title: "Tighten component previews", hash: "8f61da4", date: "Aug 10" },
  { title: "Improve keyboard navigation", hash: "e3a7b8f", date: "Aug 9" },
  { title: "Update component tokens", hash: "d9c42a1", date: "Aug 8" },
  { title: "Fix file tree sort order", hash: "b4f2e71", date: "Aug 7" },
  { title: "Add density theme variants", hash: "f1a9d55", date: "Aug 6" },
  {
    title: "Add lint exceptions for markdown code",
    hash: "2b6e4c3",
    date: "Aug 5",
  },
  { title: "Sync example metadata", hash: "9c7d8aa", date: "Aug 4" },
  { title: "Remove stale chart cache entries", hash: "1d8f2e4", date: "Aug 3" },
  { title: "Reduce hydration flicker", hash: "7e2b1d9", date: "Aug 2" },
  { title: "Improve source control summary", hash: "4e9a1b8", date: "Aug 1" },
  {
    title: "Stabilize notebook height calculation",
    hash: "f6b3d2a",
    date: "Jul 31",
  },
  { title: "Fix search index edge cases", hash: "2f4d7f1", date: "Jul 30" },
  { title: "Refactor panel composition", hash: "c1a9e88", date: "Jul 29" },
  {
    title: "Add markdown-aware diff highlight",
    hash: "5d8e2c4",
    date: "Jul 28",
  },
  { title: "Harden message list rendering", hash: "a0b2f3d", date: "Jul 27" },
];

const agentMessages: Array<{
  author: ChatMessageAuthor;
  text: string;
  time: string;
}> = [
  {
    author: "user",
    text: "Check whether the new examples are hidden from static routes.",
    time: "10:42 AM",
  },
  {
    author: "agent",
    text: "The public registry now feeds nav, index, carousel, and detail paths.",
    time: "10:42 AM",
  },
  {
    author: "user",
    text: "Run the package checks after the layout pass.",
    time: "10:43 AM",
  },
  {
    author: "agent",
    text: "I verified the example routes are registered and the carousel only includes public entries.",
    time: "10:43 AM",
  },
  {
    author: "agent",
    text: "The layout pass is ready. I also kept the example panels independently scrollable at smaller sizes.",
    time: "10:44 AM",
  },
  {
    author: "user",
    text: "Great. Does the empty state still appear when a category has no public examples?",
    time: "10:45 AM",
  },
  {
    author: "agent",
    text: "Yes. The empty state remains available, but it is no longer reached by hidden static routes.",
    time: "10:45 AM",
  },
  {
    author: "user",
    text: "Please leave the preview running while I check the responsive layout.",
    time: "10:46 AM",
  },
  {
    author: "agent",
    text: "The layout now stacks the sidebars at 1180px and keeps source control readable at mobile widths.",
    time: "10:47 AM",
  },
  {
    author: "user",
    text: "I still see horizontal clipping in the commit list on narrower windows.",
    time: "10:48 AM",
  },
  {
    author: "agent",
    text: "Good catch. I wrapped long commit titles and enabled overflow clipping in the list rows.",
    time: "10:48 AM",
  },
  {
    author: "user",
    text: "Can you include run logs for the new density benchmark command?",
    time: "10:49 AM",
  },
  {
    author: "agent",
    text: "Queued. The benchmark run is attached to this thread and should complete in under 45 seconds.",
    time: "10:49 AM",
  },
  {
    author: "user",
    text: "Add me a short summary for the release notes.",
    time: "10:50 AM",
  },
  {
    author: "agent",
    text: "Release update: navigation metadata cleanups, preview polish, responsive layout fixes, and commit history expansion.",
    time: "10:50 AM",
  },
  {
    author: "user",
    text: "Can we keep the previous empty state behavior for protected folders?",
    time: "10:51 AM",
  },
  {
    author: "agent",
    text: "Yes. Public route checks are unchanged; private folders continue to render the empty-state fallback.",
    time: "10:51 AM",
  },
  {
    author: "agent",
    text: "I also added fallback copy for hidden routes to avoid dead-end screens during navigation.",
    time: "10:52 AM",
  },
  {
    author: "user",
    text: "Looks good, leave it as-is and I’ll run the final smoke tests.",
    time: "10:53 AM",
  },
  {
    author: "user",
    text: "Can we add the last two feature branches to staged changes so reviewers can inspect them quickly?",
    time: "10:54 AM",
  },
  {
    author: "agent",
    text: "I added placeholders for `feature/benchmarks` and `fix/notebook-scroll` in staged changes and kept them read-only until review.",
    time: "10:54 AM",
  },
  {
    author: "user",
    text: "Please include changelog anchors in commit details for those branches.",
    time: "10:55 AM",
  },
  {
    author: "agent",
    text: "Done. Both commit entries now include links to the release notes anchors and internal issue references.",
    time: "10:55 AM",
  },
  {
    author: "user",
    text: "Any blocker before we cut the next alpha tag?",
    time: "10:56 AM",
  },
  {
    author: "agent",
    text: "No blockers. Remaining risk is visual polish around the history panel on very narrow terminals only.",
    time: "10:56 AM",
  },
  {
    author: "user",
    text: "Can we ship with that risk noted instead of delaying?",
    time: "10:57 AM",
  },
  {
    author: "agent",
    text: "Yes—logged as a known terminal-width regression with a follow-up task and screenshot artifacts attached.",
    time: "10:57 AM",
  },
  {
    author: "user",
    text: "Tag the release and post the checklist with timestamps for traceability.",
    time: "10:58 AM",
  },
  {
    author: "agent",
    text: "Release tag is ready and the handoff checklist now includes full timestamps for each merged commit.",
    time: "10:59 AM",
  },
];

const activityItems = [
  {
    id: "files",
    label: "Files",
    icon: <Files aria-hidden="true" size={18} strokeWidth={1.75} />,
  },
  {
    id: "search",
    label: "Search",
    icon: <Search aria-hidden="true" size={18} strokeWidth={1.75} />,
  },
  {
    id: "source-control",
    label: "Source control",
    icon: <GitBranch aria-hidden="true" size={18} strokeWidth={1.75} />,
  },
  {
    id: "debug",
    label: "Run and debug",
    icon: <Bug aria-hidden="true" size={18} strokeWidth={1.75} />,
  },
  {
    id: "terminal",
    label: "Terminal",
    icon: <Terminal aria-hidden="true" size={18} strokeWidth={1.75} />,
  },
  {
    id: "extensions",
    label: "Extensions",
    icon: <Blocks aria-hidden="true" size={18} strokeWidth={1.75} />,
  },
];

const codeKeywords = new Set([
  "const",
  "default",
  "export",
  "from",
  "function",
  "import",
  "return",
]);

const codeIdentifiers = new Set([
  "AccordionSidebar",
  "AgentSidebar",
  "EditorPanel",
  "IdeExample",
  "WorkspaceShell",
]);

const codeAttributes = new Set([
  "activeFile",
  "checks",
  "context",
  "file",
  "minimap",
  "mode",
  "showChanges",
  "lines",
  "prompt",
  "branch",
  "errors",
  "warnings",
  "status",
  "title",
]);

const editorTabs = [
  { id: "ide-example", label: "IdeExample.tsx" },
  { id: "examples", label: "examples.ts" },
  { id: "site-layout", label: "SiteLayout.astro" },
  { id: "global-css", label: "global.css" },
  { id: "code-block", label: "CodeBlock.astro" },
  { id: "metrics-dashboard", label: "MetricsDashboard.tsx" },
  { id: "package", label: "package.json" },
  { id: "astro-config", label: "astro.config.mjs" },
].map((tab) => ({ ...tab, childrenStart: <FileIcon name={tab.label} /> }));

const editorBreadcrumb = ["src", "components", "full-apps"].map((folder) => ({
  label: folder,
  childrenStart: <FileIcon name={folder} folder />,
}));

function renderEditorLine(line: string) {
  return line
    .split(/("(?:[^"\\]|\\.)*")|(<\/?[A-Za-z][\w-]*)|(\b[A-Za-z][\w]*\b)/)
    .filter((token): token is string => token !== undefined && token !== "")
    .map((token, index) => {
      const tokenClassName = token.startsWith('"')
        ? "ide-code-string"
        : token.startsWith("<")
          ? "ide-code-tag"
          : codeKeywords.has(token)
            ? "ide-code-keyword"
            : codeIdentifiers.has(token)
              ? "ide-code-identifier"
              : codeAttributes.has(token)
                ? "ide-code-attribute"
                : undefined;

      return (
        <span key={`${index}-${token}`} className={tokenClassName}>
          {token}
        </span>
      );
    });
}

export default function IdeExample() {
  const filesId = useId();
  const terminalId = useId();
  const agentId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes("code-editor-ide");
  const terminalHeight = paneSizes.terminal;
  const [expandedFileIds, setExpandedFileIds] = useState([
    "src",
    "components",
    "full-apps",
    "layouts",
    "pages",
    "lib",
    "styles",
    "scripts",
  ]);
  const [selectedFileId, setSelectedFileId] = useState<string | undefined>(
    "ide-example",
  );
  const [searchValue, setSearchValue] = useState("");
  const [openSidebarPanels, setOpenSidebarPanels] = useState([
    "files",
    "staged",
    "history",
  ]);
  const [messageDraft, setMessageDraft] = useState(
    "Turn this into a launch checklist",
  );
  const [model, setModel] = useState("sonnet");
  const [selectedTerminalTab, setSelectedTerminalTab] = useState("terminal");

  return (
    <Window
      osControls="mac"
      depth={0}
      header={
        <View
          aria-label="IDE toolbar"
          className="example-centered-bar"
          depth={0}
          size="sm"
          border="block-end"
          layout="grid"
          orientation="horizontal"
          align="center"
          gap="none"
        >
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding={false}
            gap="none"
          >
            <Button
              type="button"
              appearance="ghost"
              emphasis="primary"
              size="sm"
            >
              my-project
            </Button>
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding={false}
            gap="none"
          >
            <View
              layout="flex"
              orientation="horizontal"
              align="center"
              gap="xs"
              padding={false}
              className="ide-toolbar-search"
            >
              <ButtonGroup aria-label="Search result navigation" size="sm">
                <Button
                  type="button"
                  aria-label="Previous search result"
                  appearance="ghost"
                  emphasis="tertiary"
                  square
                >
                  ←
                </Button>
                <Button
                  type="button"
                  aria-label="Next search result"
                  appearance="ghost"
                  emphasis="tertiary"
                  square
                >
                  →
                </Button>
              </ButtonGroup>
              <Input
                aria-label="Search files"
                placeholder="Search workspace..."
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                size="sm"
              />
            </View>
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding={false}
            gap="none"
          >
            <Button
              type="button"
              aria-label="Toggle sidebar"
              size="sm"
              appearance="ghost"
              emphasis="primary"
              square
            >
              <PanelLeft aria-hidden="true" size={14} strokeWidth={1.75} />
            </Button>
            <Button
              type="button"
              aria-label="Open chat"
              size="sm"
              appearance="ghost"
              emphasis="primary"
              square
            >
              <MessageSquare aria-hidden="true" size={14} strokeWidth={1.75} />
            </Button>
          </View>
        </View>
      }
      border="border"
      padding={false}
      className="example-app-root"
      aria-label="IDE command example"
      data-file-icon-license={iconLicense}
    >
      <View
        layout="grid"
        padding={false}
        gap="none"
        rows={["fill", "auto"]}
        flex="grow"
      >
        <View
          layout="grid"
          padding={false}
          gap="none"
          overflowX="auto"
          // eslint-disable-next-line examples/no-raw-styles -- Apply the saved files and agent pane widths to the constrained workspace grid.
          style={{
            gridTemplateColumns: exampleWorkspaceColumns(
              {
                minRem: filesMinWidthRem,
                defaultRem: 15,
                width: paneSizes.files,
              },
              editorMinWidthRem,
              {
                minRem: agentMinWidthRem,
                defaultRem: 17,
                width: paneSizes.agent,
              },
              navigationWidthRem,
            ),
          }}
        >
          <View
            role="navigation"
            aria-label="Workspace views"
            padding={true}
            size="sm"
            className="ide-global-navigation"
            orientation="vertical"
            align="center"
            justify="between"
            border="none"
            gap="xl"
          >
            <View
              orientation="vertical"
              align="center"
              gap="none"
              padding={false}
            >
              {activityItems.map((item) => {
                const isActive = item.id === "files";

                return (
                  <Button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    aria-label={item.label}
                    title={item.label}
                    appearance="ghost"
                    emphasis="primary"
                    size="xl"
                    square
                    selected={isActive}
                  >
                    {item.icon}
                  </Button>
                );
              })}
            </View>
            <View
              layout="grid"
              gap="md"
              padding={false}
              className="ide-global-nav-footer"
            >
              <Button
                type="button"
                aria-label="Settings"
                size="xl"
                appearance="ghost"
                emphasis="primary"
                square
              >
                <Settings aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
            </View>
          </View>
          <View
            id={filesId}
            border="none"
            gap="none"
            overflow="hidden"
            className="ide-sidebar"
            aria-label="Project files"
            role="complementary"
            depth={0}
            padding={false}
          >
            <View
              layout="grid"
              padding={false}
              gap="none"
              rows={["fill"]}
              flex="grow"
            >
              <Accordion
                value={openSidebarPanels}
                onValueChange={setOpenSidebarPanels}
                panelPadding={false}
                fill
                size="sm"
                items={[
                  {
                    id: "files",
                    label: "Files",
                    childrenEnd: (
                      <Button
                        type="button"
                        aria-label="New file"
                        appearance="ghost"
                        emphasis="primary"
                        size="xs"
                        square
                      >
                        <Plus aria-hidden="true" size={12} strokeWidth={1.75} />
                      </Button>
                    ),
                    chevronPosition: "end",
                    scroll: true,
                    content: (
                      <View
                        className="ide-accordion-panel"
                        width="auto"
                        padding={false}
                        gap="none"
                      >
                        <Tree
                          size="sm"
                          aria-label="Files"
                          activeId={editorTabs[0].id}
                          expandedIds={expandedFileIds}
                          onExpandedIdsChange={setExpandedFileIds}
                          selectedId={selectedFileId}
                          onSelectedIdChange={setSelectedFileId}
                          showChildHairline
                          className="ide-file-tree"
                          items={fileTreeItemsWithIcons}
                        />
                      </View>
                    ),
                  },
                  {
                    id: "staged",
                    label: "Changes",
                    childrenEnd: (
                      <Button
                        type="button"
                        aria-label="Refresh changes"
                        appearance="ghost"
                        emphasis="primary"
                        size="xs"
                        square
                      >
                        <RefreshCw
                          aria-hidden="true"
                          size={12}
                          strokeWidth={1.75}
                        />
                      </Button>
                    ),
                    chevronPosition: "end",
                    scroll: true,
                    content: (
                      <View
                        className="ide-accordion-panel"
                        width="auto"
                        padding={false}
                        gap="none"
                      >
                        <View layout="grid" gap="xs" padding={false}>
                          {[
                            {
                              label: "Staged",
                              changes: stagedChanges,
                              action: "Unstage",
                              checked: true,
                            },
                            {
                              label: "Unstaged",
                              changes: unstagedChanges,
                              action: "Stage",
                              checked: false,
                            },
                          ].map(({ label, changes, action, checked }) => (
                            <Fragment key={label}>
                              <Text
                                emphasis="secondary"
                                size="xs"
                                className="ide-change-label"
                                title
                              >
                                {label}
                              </Text>
                              <List
                                aria-label={`${label} changes`}
                                gap="xs"
                                size="sm"
                                items={changes.map(({ file }) => ({
                                  id: file,
                                  label: file,
                                  childrenStart: <FileIcon name={file} />,
                                  childrenEnd: (
                                    <Checkbox
                                      aria-label={`${action} ${file}`}
                                      checked={checked}
                                      size="sm"
                                    />
                                  ),
                                }))}
                              />
                            </Fragment>
                          ))}
                        </View>
                      </View>
                    ),
                  },
                  {
                    id: "history",
                    label: "Commit history",
                    chevronPosition: "end",
                    scroll: true,
                    content: (
                      <View
                        className="ide-accordion-panel"
                        width="auto"
                        padding={false}
                        gap="none"
                      >
                        <Timeline
                          aria-label="Commit history"
                          size="xs"
                          items={commitHistory.map((commit) => ({
                            id: commit.hash,
                            title: commit.title,
                            detail: `${commit.hash} · ${commit.date}`,
                          }))}
                        />
                      </View>
                    ),
                  },
                ]}
              />
            </View>
          </View>
          <ExampleResizeRail
            label="Resize project files"
            controls={filesId}
            orientation="vertical"
            controlledSide="before"
            minRem={filesMinWidthRem}
            otherMinRem={editorMinWidthRem}
            onResize={(width) => setPaneSize("files", width)}
          />
          <View
            layout="grid"
            padding={false}
            gap="none"
            className={
              terminalHeight === undefined
                ? "ide-editor-panel"
                : "ide-editor-panel ide-editor-panel-resized"
            }
            // eslint-disable-next-line examples/no-raw-styles -- Apply the saved terminal height to the editor's bottom grid track.
            style={
              terminalHeight === undefined
                ? undefined
                : {
                    gridTemplateRows: `minmax(${editorMinHeightRem}rem, 1fr) 1px clamp(${terminalMinHeightRem}rem, ${terminalHeight}px, calc(100% - ${editorMinHeightRem}rem - 1px))`,
                  }
            }
          >
            <View
              layout="grid"
              padding={false}
              gap="none"
              rows={["auto", "auto", "fill"]}
            >
              <View
                layout="grid"
                align="center"
                padding={false}
                gap="none"
                border="block-end"
                columns={["fill", "auto"]}
              >
                <Tabs
                  tabStyle="block"
                  aria-label="Open buffers"
                  padding={false}
                  value={editorTabs[0].id}
                  items={editorTabs}
                />
                <View
                  align="center"
                  gap="2xs"
                  orientation="horizontal"
                  padding={false}
                  flex="fixed"
                  className="ide-tab-actions"
                  aria-label="Editor actions"
                >
                  <Button
                    type="button"
                    aria-label="New editor tab"
                    size="sm"
                    appearance="ghost"
                    emphasis="primary"
                    square
                  >
                    <Plus aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="More editor actions"
                    size="sm"
                    appearance="ghost"
                    emphasis="primary"
                    square
                  >
                    <Ellipsis aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Split editor"
                    size="sm"
                    appearance="ghost"
                    emphasis="primary"
                    square
                  >
                    <SplitSquareHorizontal
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.75}
                    />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Maximize editor"
                    size="sm"
                    appearance="ghost"
                    emphasis="primary"
                    square
                  >
                    <Maximize2
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.75}
                    />
                  </Button>
                </View>
              </View>
              <View size="sm" padding depth={-2}>
                <Breadcrumb
                  emphasis="tertiary"
                  items={[
                    ...editorBreadcrumb,
                    {
                      label: editorTabs[0].label,
                      childrenStart: editorTabs[0].childrenStart,
                    },
                  ]}
                />
              </View>
              {/* ScrollArea needs a shrinkable parent to remain bounded by the editor grid row. */}
              <View
                border="none"
                depth={-2}
                gap="none"
                overflow="hidden"
                padding={false}
              >
                <ScrollArea
                  orientation="both"
                  scrollAnchor="bottom"
                  className="ide-scroll-area"
                >
                  <Text
                    as="pre"
                    size="xs"
                    className="ide-editor"
                    aria-label="Editor"
                  >
                    <code>
                      {[
                        "import {",
                        "  AccordionSidebar,",
                        "  AgentSidebar,",
                        "  EditorPanel,",
                        "  StatusBar,",
                        "  TerminalPanel,",
                        '} from "./panels";',
                        'import { WorkspaceShell } from "./WorkspaceShell";',
                        'import { usePackageChecks } from "../../lib/usePackageChecks";',
                        "",
                        'const activeFile = "IdeExample.tsx";',
                        'const branch = "main";',
                        'const agentMode = "review";',
                        'const agentContext = "examples";',
                        "",
                        "const terminalLines = [",
                        '  "$ pnpm check",',
                        '  "Checking example package types...",',
                        '  "Found 0 errors.",',
                        '  "$ pnpm test",',
                        '  "Tests: 18 passed, 18 total",',
                        '  "$ git status --short",',
                        '  " M src/components/full-apps/IdeExample.tsx",',
                        "];",
                        "",
                        "export default function IdeExample() {",
                        "  const checks = usePackageChecks();",
                        "  const { status, errors, warnings } = checks;",
                        "",
                        "  return (",
                        "    <WorkspaceShell",
                        '      title="Density examples"',
                        "      activeFile={activeFile}",
                        "      status={status}",
                        "    >",
                        "      <AccordionSidebar",
                        "        activeFile={activeFile}",
                        "        showChanges",
                        "      />",
                        "      <EditorPanel",
                        "        file={activeFile}",
                        "        checks={checks}",
                        "        minimap={false}",
                        "      />",
                        "",
                        "      <TerminalPanel",
                        "        lines={terminalLines}",
                        '        prompt="my-project"',
                        "      />",
                        "",
                        "      <AgentSidebar",
                        "        mode={agentMode}",
                        "        context={agentContext}",
                        "      />",
                        "",
                        "      <StatusBar",
                        "        branch={branch}",
                        "        errors={errors}",
                        "        warnings={warnings}",
                        "      />",
                        "    </WorkspaceShell>",
                        "  );",
                        "}",
                      ].map((line, index) => (
                        <span
                          key={`${index}-${line}`}
                          className="ide-code-line"
                        >
                          <span className="ide-line-number">{index + 1}</span>
                          <span>{line ? renderEditorLine(line) : " "}</span>
                        </span>
                      ))}
                    </code>
                  </Text>
                </ScrollArea>
              </View>
            </View>
            <ExampleResizeRail
              label="Resize terminal"
              controls={terminalId}
              orientation="horizontal"
              controlledSide="after"
              minRem={terminalMinHeightRem}
              otherMinRem={editorMinHeightRem}
              onResize={(height) => setPaneSize("terminal", height)}
            />
            <View
              id={terminalId}
              role="region"
              layout="grid"
              padding={false}
              gap="none"
              rows={["auto", "fill"]}
              overflow="hidden"
              aria-label="Terminal"
              depth={-1}
            >
              <View
                layout="grid"
                align="center"
                gap="xl"
                padding={false}
                border="block-end"
                columns={["fill", "auto"]}
                className="ide-terminal-toolbar"
              >
                <Tabs
                  aria-label="Terminal tabs"
                  items={[
                    { id: "terminal", label: "Terminal" },
                    { id: "problems", label: "Problems" },
                    { id: "output", label: "Output" },
                  ]}
                  onValueChange={setSelectedTerminalTab}
                  size="xs"
                  tabStyle="button"
                  value={selectedTerminalTab}
                />
                <View
                  align="center"
                  gap="2xs"
                  orientation="horizontal"
                  padding={false}
                  flex="fixed"
                >
                  <Button
                    type="button"
                    aria-label="New terminal"
                    size="sm"
                    appearance="ghost"
                    emphasis="secondary"
                    square
                  >
                    <Plus aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Split terminal"
                    size="sm"
                    appearance="ghost"
                    emphasis="secondary"
                    square
                  >
                    <SplitSquareHorizontal
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.75}
                    />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Kill terminal"
                    size="sm"
                    appearance="ghost"
                    emphasis="secondary"
                    square
                  >
                    <Trash2 aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Terminal layout"
                    size="sm"
                    appearance="ghost"
                    emphasis="secondary"
                    square
                  >
                    <Columns2 aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="More terminal actions"
                    size="sm"
                    appearance="ghost"
                    emphasis="secondary"
                    square
                  >
                    <Ellipsis aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                </View>
              </View>
              {/* The terminal shares the editor's bounded-scroll pattern below its fixed toolbar. */}
              <View
                border="none"
                depth={-2}
                gap="none"
                overflow="hidden"
                padding={false}
              >
                <ScrollArea orientation="both" className="ide-scroll-area">
                  <Text as="pre" size="xs" className="ide-terminal">
                    <code>
                      <span className="ide-code-prompt">$ </span>pnpm --filter
                      www ts{"\n"}
                      <span className="ide-code-keyword">astro</span> sync
                      complete
                      {"\n"}
                      <span className="ide-code-keyword">tsc</span>{" "}
                      <span className="ide-code-flag">--noEmit</span>
                      {"\n"}
                      <span className="ide-code-success">Found 0 errors.</span>
                      {"\n\n"}
                      <span className="ide-code-prompt">$ </span>pnpm --filter
                      examples lint{"\n"}
                      <span className="ide-code-success">
                        Checked 42 files. No warnings found.
                      </span>
                      {"\n\n"}
                      <span className="ide-code-prompt">$ </span>pnpm --filter
                      examples test:examples{"\n"}
                      <span>✓ IDE command example renders (184 ms){"\n"}</span>
                      <span>
                        ✓ examples index lists public routes (103 ms){"\n"}
                      </span>
                      <span className="ide-code-success">
                        Tests: 18 passed, 18 total
                      </span>
                      {"\n\n"}
                      <span className="ide-code-prompt">$ </span>git status
                      --short
                      {"\n"}
                      <span> M src/IdeExample.tsx{"\n"}</span>
                      <span className="ide-code-prompt">$ </span>
                    </code>
                  </Text>
                </ScrollArea>
              </View>
            </View>
          </View>
          <ExampleResizeRail
            label="Resize agent chat"
            controls={agentId}
            orientation="vertical"
            controlledSide="after"
            minRem={agentMinWidthRem}
            otherMinRem={editorMinWidthRem}
            onResize={(width) => setPaneSize("agent", width)}
          />
          <View
            id={agentId}
            border="none"
            gap="none"
            className="ide-agent-sidebar"
            aria-label="Agent chat"
            role="complementary"
            depth={0}
            padding={false}
          >
            <View
              layout="grid"
              padding={false}
              gap="none"
              rows={["auto", "fill", "auto"]}
              flex="grow"
            >
              <View
                orientation="horizontal"
                align="center"
                justify="between"
                gap="sm"
                padding={true}
                border="block-end"
              >
                <Text emphasis="secondary" size="xs">
                  Agent
                </Text>
                <View
                  align="center"
                  gap="2xs"
                  orientation="horizontal"
                  padding={false}
                  aria-label="Agent actions"
                >
                  <Button
                    type="button"
                    aria-label="Open pull request"
                    size="sm"
                    appearance="ghost"
                    emphasis="primary"
                    square
                  >
                    <GitPullRequest
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.75}
                    />
                  </Button>
                  <Button
                    type="button"
                    aria-label="More agent actions"
                    size="sm"
                    appearance="ghost"
                    emphasis="primary"
                    square
                  >
                    <Ellipsis aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                </View>
              </View>
              <View
                border="none"
                depth={0}
                padding={false}
                gap="3xl"
                scroll
                scrollAnchor="bottom"
                showReturnToBottom
                overflow="auto"
              >
                <View gap="3xl" padding={true}>
                  {agentMessages.map((message) => (
                    <ChatMessage
                      key={`${message.author}-${message.text}`}
                      author={message.author}
                      size="sm"
                      time={message.time}
                      actions={
                        message.author === "agent" ? (
                          <>
                            <Button
                              aria-label="Copy response"
                              appearance="ghost"
                              emphasis="primary"
                              size="xs"
                              square
                            >
                              <Copy
                                aria-hidden="true"
                                size={12}
                                strokeWidth={1.75}
                              />
                            </Button>
                            <Button
                              aria-label="Refresh response"
                              appearance="ghost"
                              emphasis="primary"
                              size="xs"
                              square
                            >
                              <RefreshCw
                                aria-hidden="true"
                                size={12}
                                strokeWidth={1.75}
                              />
                            </Button>
                          </>
                        ) : undefined
                      }
                    >
                      {message.text}
                    </ChatMessage>
                  ))}
                </View>
              </View>
              <form
                className="ide-agent-composer"
                onSubmit={(event) => {
                  event.preventDefault();
                }}
              >
                <ChatInput
                  aria-label="Ask agent"
                  value={messageDraft}
                  onChange={(event) => setMessageDraft(event.target.value)}
                  appearance="ghost"
                  emphasis="primary"
                  size="sm"
                  submitEmphasis="primary"
                  childrenEnd={<ExampleContextMeter percent={42} />}
                  optionsContent={
                    <View
                      align="center"
                      gap="xs"
                      orientation="horizontal"
                      padding={false}
                      wrap
                    >
                      <Select
                        aria-label="Model"
                        value={model}
                        onValueChange={(value) => {
                          if (typeof value === "string") setModel(value);
                        }}
                        appearance="ghost"
                        emphasis="tertiary"
                        size="sm"
                        items={[
                          { value: "sonnet", label: "Sonnet" },
                          { value: "opus", label: "Opus" },
                          { value: "haiku", label: "Haiku" },
                        ]}
                      />
                    </View>
                  }
                />
              </form>
            </View>
          </View>
        </View>
        <View depth={0} padding={false} border="border" emphasis="tertiary">
          <View
            aria-label="IDE status"
            className="example-centered-bar"
            size="sm"
            border="none"
            layout="grid"
            orientation="horizontal"
            align="center"
            gap="none"
          >
            <View
              orientation="horizontal"
              align="center"
              width="auto"
              padding={false}
              gap="none"
            >
              <View
                layout="flex"
                width="auto"
                orientation="horizontal"
                align="center"
                gap="xl"
                padding={false}
              >
                <View
                  layout="flex"
                  width="auto"
                  orientation="horizontal"
                  align="center"
                  gap="md"
                  padding={false}
                >
                  <GitBranch aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Text size="xs">main</Text>
                </View>
                <View
                  layout="flex"
                  width="auto"
                  orientation="horizontal"
                  align="center"
                  gap="md"
                  padding={false}
                >
                  <Check aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Text size="xs">Formatting</Text>
                </View>
              </View>
            </View>
            <View
              orientation="horizontal"
              align="center"
              width="auto"
              padding={false}
              gap="none"
            >
              <View
                role="img"
                aria-label="0 errors and 5 warnings"
                layout="flex"
                width="auto"
                orientation="horizontal"
                align="center"
                gap="xl"
                padding={false}
              >
                <View
                  layout="flex"
                  width="auto"
                  orientation="horizontal"
                  align="center"
                  gap="md"
                  padding={false}
                >
                  <CircleX aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Text size="xs">0</Text>
                </View>
                <View
                  layout="flex"
                  width="auto"
                  orientation="horizontal"
                  align="center"
                  gap="md"
                  padding={false}
                >
                  <TriangleAlert
                    aria-hidden="true"
                    size={14}
                    strokeWidth={1.75}
                  />
                  <Text size="xs">5</Text>
                </View>
              </View>
            </View>
            <View
              orientation="horizontal"
              align="center"
              width="auto"
              padding={false}
              gap="none"
            >
              <View
                layout="flex"
                width="auto"
                orientation="horizontal"
                align="center"
                gap="xl"
                padding={false}
              >
                <View
                  layout="flex"
                  width="auto"
                  orientation="horizontal"
                  align="center"
                  gap="md"
                  padding={false}
                >
                  <UserRound aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Text size="xs">Live collab</Text>
                </View>
                <View
                  layout="flex"
                  width="auto"
                  orientation="horizontal"
                  align="center"
                  gap="md"
                  padding={false}
                >
                  <Database aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Text size="xs">Connect</Text>
                </View>
                <Bell aria-label="Notifications" size={14} strokeWidth={1.75} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </Window>
  );
}
