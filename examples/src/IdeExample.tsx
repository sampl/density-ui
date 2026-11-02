import {
  Accordion,
  Button,
  ButtonGroup,
  ChatInput,
  ChatMessage,
  Checkbox,
  Input,
  ListItem,
  Label,
  MacTrafficLights,
  Tabs,
  Panel,
  ResizeRail,
  Select,
  ScrollArea,
  Timeline,
  Toolbar,
  Tree,
  View,
  type ChatMessageAuthor,
  type TreeItem,
} from "density-ui/react";
import { useState } from "react";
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
  File,
  Files,
  GitBranch,
  GitPullRequest,
  Maximize2,
  MessageSquare,
  PanelLeft,
  Play,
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
            ],
          },
        ],
      },
      {
        id: "layouts",
        label: "layouts",
        children: [{ id: "site-layout", label: "SiteLayout.astro" }],
      },
      {
        id: "pages",
        label: "pages",
        children: [
          { id: "examples", label: "examples.astro" },
          { id: "index", label: "index.astro" },
        ],
      },
    ],
  },
  { id: "package", label: "package.json" },
  { id: "astro-config", label: "astro.config.mjs" },
];

function withFileTreeIcons(items: TreeItem[]): TreeItem[] {
  return items.map((item) => {
    return {
      ...item,
      childrenStart: item.children?.length ? undefined : (
        <File aria-hidden="true" size={14} strokeWidth={1.75} />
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
  "status",
  "title",
]);

const initialEditorTabs = [
  { id: "ide-example", label: "IdeExample.tsx", dismissable: true },
  { id: "examples", label: "examples.ts", dismissable: true },
  { id: "site-layout", label: "SiteLayout.astro", dismissable: true },
  { id: "global-css", label: "global.css", dismissable: true },
];

function renderEditorLine(line: string) {
  return line
    .split(/("(?:[^"\\]|\\.)*")|(<\/?[A-Za-z][\w-]*)|(\b[A-Za-z][\w]*\b)/)
    .filter((token): token is string => token !== undefined && token !== "")
    .map((token, index) => {
      const tokenStyle = token.startsWith('"')
        ? styles.codeString
        : token.startsWith("<")
          ? styles.codeTag
          : codeKeywords.has(token)
            ? styles.codeKeyword
            : codeIdentifiers.has(token)
              ? styles.codeIdentifier
              : codeAttributes.has(token)
                ? styles.codeAttribute
                : undefined;

      return (
        <span key={`${index}-${token}`} style={tokenStyle}>
          {token}
        </span>
      );
    });
}

export default function IdeExample() {
  const [expandedFileIds, setExpandedFileIds] = useState([
    "src",
    "components",
    "full-apps",
    "layouts",
    "pages",
  ]);
  const [selectedFileId, setSelectedFileId] = useState<string | undefined>(
    "ide-example",
  );
  const [searchValue, setSearchValue] = useState("");
  const [editorTabs, setEditorTabs] = useState(initialEditorTabs);
  const [selectedEditorTab, setSelectedEditorTab] = useState(
    initialEditorTabs[0].id,
  );
  const [selectedTerminalTab, setSelectedTerminalTab] = useState("terminal");

  const dismissEditorTab = (dismissedTabId: string) => {
    const dismissedTabIndex = editorTabs.findIndex(
      (tab) => tab.id === dismissedTabId,
    );
    const remainingTabs = editorTabs.filter((tab) => tab.id !== dismissedTabId);

    setEditorTabs(remainingTabs);

    if (dismissedTabId === selectedEditorTab && remainingTabs.length > 0) {
      setSelectedEditorTab(
        remainingTabs[Math.max(0, dismissedTabIndex - 1)].id,
      );
    }
  };
  return (
    <Panel
      border="border"
      gap="none"
      padding={false}
      style={styles.shell}
      aria-label="IDE command example"
    >
      <View layout="grid" padding={false} gap="none" style={styles.shellLayout}>
        <Toolbar
          aria-label="IDE toolbar"
          depth="3"
          size="sm"
          style={styles.windowToolbar}
          childrenStart={
            <>
              <MacTrafficLights />
              <Button
                type="button"
                emphasis="ghost-primary"
                size="sm"
                style={styles.projectButton}
              >
                my-project
              </Button>
            </>
          }
          childrenMiddle={
            <View
              layout="flex"
              orientation="horizontal"
              align="center"
              gap="xs"
              padding={false}
              style={styles.toolbarSearch}
            >
              <ButtonGroup aria-label="Search result navigation" size="sm">
                <Button
                  type="button"
                  aria-label="Previous search result"
                  emphasis="ghost-primary"
                  square
                >
                  ←
                </Button>
                <Button
                  type="button"
                  aria-label="Next search result"
                  emphasis="ghost-primary"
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
                style={styles.searchInput}
              />
            </View>
          }
          childrenEnd={
            <>
              <Button
                type="button"
                aria-label="Run preview"
                size="sm"
                emphasis="ghost-primary"
                square
              >
                <Play
                  aria-hidden="true"
                  size={14}
                  strokeWidth={1.75}
                  fill="currentColor"
                />
              </Button>
              <Button
                type="button"
                aria-label="Toggle sidebar"
                size="sm"
                emphasis="ghost-primary"
                square
              >
                <PanelLeft aria-hidden="true" size={14} strokeWidth={1.75} />
              </Button>
              <Button
                type="button"
                aria-label="Open chat"
                size="sm"
                emphasis="ghost-primary"
                square
              >
                <MessageSquare
                  aria-hidden="true"
                  size={14}
                  strokeWidth={1.75}
                />
              </Button>
            </>
          }
        />
        <View layout="grid" padding={false} gap="none" style={styles.workspace}>
          <Toolbar
            role="navigation"
            aria-label="Workspace views"
            orientation="vertical"
            padding={true}
            size="sm"
            style={styles.globalNavigation}
            childrenStart={
              <>
                {activityItems.map((item) => {
                  const isActive = item.id === "files";

                  return (
                    <Button
                      key={item.id}
                      type="button"
                      aria-current={isActive ? "page" : undefined}
                      aria-label={item.label}
                      title={item.label}
                      emphasis="ghost-primary"
                      size="xl"
                      square
                      selected={isActive}
                    >
                      {item.icon}
                    </Button>
                  );
                })}
              </>
            }
            childrenEnd={
              <View
                layout="grid"
                gap="md"
                padding={false}
                style={styles.globalNavFooter}
              >
                <Button
                  type="button"
                  aria-label="Settings"
                  size="xl"
                  emphasis="ghost-primary"
                  square
                >
                  <Settings aria-hidden="true" size={16} strokeWidth={1.75} />
                </Button>
                <Button
                  type="button"
                  aria-label="Open account"
                  size="xl"
                  emphasis="ghost-primary"
                  square
                >
                  <UserRound aria-hidden="true" size={16} strokeWidth={1.75} />
                </Button>
              </View>
            }
          />
          <Panel
            gap="none"
            style={styles.sidebar}
            aria-label="Project files"
            role="complementary"
            depth="3"
            padding={false}
          >
            <View
              layout="grid"
              padding={false}
              gap="none"
              style={styles.sidebarLayout}
            >
              <Accordion
                defaultValue={["files", "staged", "history"]}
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
                        emphasis="ghost-primary"
                        size="xs"
                        square
                      >
                        <Plus aria-hidden="true" size={12} strokeWidth={1.75} />
                      </Button>
                    ),
                    chevronPosition: "end",
                    scroll: true,
                    content: (
                      <div style={styles.accordionPanel}>
                        <Tree
                          size="sm"
                          aria-label="Files"
                          expandedIds={expandedFileIds}
                          onExpandedIdsChange={setExpandedFileIds}
                          selectedId={selectedFileId}
                          onSelectedIdChange={setSelectedFileId}
                          showChildHairline
                          rowStyle={styles.fileRow}
                          items={fileTreeItemsWithIcons}
                        />
                      </div>
                    ),
                  },
                  {
                    id: "staged",
                    label: "Changes",
                    childrenEnd: (
                      <Button
                        type="button"
                        aria-label="Refresh changes"
                        emphasis="ghost-primary"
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
                      <div style={styles.accordionPanel}>
                        <View layout="grid" gap="xs" padding={false}>
                          <Label
                            emphasis="secondary"
                            size="xs"
                            style={{ paddingTop: "0.25rem" }}
                            title
                          >
                            Staged
                          </Label>
                          {stagedChanges.map((change) => (
                            <ListItem
                              key={change.file}
                              as="div"
                              size="sm"
                              title={change.file}
                              childrenEnd={
                                <Checkbox
                                  aria-label={`Stage ${change.file}`}
                                  size="sm"
                                />
                              }
                            />
                          ))}
                          <Label
                            emphasis="secondary"
                            size="xs"
                            style={{ paddingTop: "0.25rem" }}
                            title
                          >
                            Unstaged
                          </Label>
                          {unstagedChanges.map((change) => (
                            <ListItem
                              key={change.file}
                              as="div"
                              size="sm"
                              title={change.file}
                              childrenEnd={
                                <Checkbox
                                  aria-label={`Stage ${change.file}`}
                                  size="sm"
                                />
                              }
                            />
                          ))}
                        </View>
                      </div>
                    ),
                  },
                  {
                    id: "history",
                    label: "Commit history",
                    chevronPosition: "end",
                    scroll: true,
                    content: (
                      <div style={styles.accordionPanel}>
                        <Timeline
                          aria-label="Commit history"
                          size="xs"
                          items={commitHistory.map((commit) => ({
                            id: commit.hash,
                            title: commit.title,
                            detail: `${commit.hash} · ${commit.date}`,
                          }))}
                        />
                      </div>
                    ),
                  },
                ]}
              />
            </View>
          </Panel>
          <ResizeRail orientation="vertical" />
          <View
            layout="grid"
            padding={false}
            gap="none"
            style={styles.editorPanel}
          >
            <View
              layout="grid"
              align="center"
              padding={false}
              gap="none"
              style={styles.editorTabsBar}
            >
              <div style={styles.tabStrip}>
                <Tabs
                  tabStyle="block"
                  aria-label="Open buffers"
                  padding={false}
                  value={selectedEditorTab}
                  onValueChange={setSelectedEditorTab}
                  onItemDismiss={dismissEditorTab}
                  listProps={{ style: styles.pageTabs }}
                  items={editorTabs}
                />
              </div>
              <View
                align="center"
                gap="2xs"
                orientation="horizontal"
                padding={false}
                style={styles.tabActions}
                aria-label="Editor actions"
              >
                <Button
                  type="button"
                  aria-label="New editor tab"
                  size="sm"
                  emphasis="ghost-primary"
                  square
                >
                  <Plus aria-hidden="true" size={14} strokeWidth={1.75} />
                </Button>
                <Button
                  type="button"
                  aria-label="More editor actions"
                  size="sm"
                  emphasis="ghost-primary"
                  square
                >
                  <Ellipsis aria-hidden="true" size={14} strokeWidth={1.75} />
                </Button>
                <Button
                  type="button"
                  aria-label="Split editor"
                  size="sm"
                  emphasis="ghost-primary"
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
                  emphasis="ghost-primary"
                  square
                >
                  <Maximize2 aria-hidden="true" size={14} strokeWidth={1.75} />
                </Button>
              </View>
            </View>
            <Panel gap="none" padding={false} style={styles.editorScrollPanel}>
              <ScrollArea
                orientation="both"
                scrollAnchor="bottom"
                style={styles.scrollArea}
              >
                <pre style={styles.editor} aria-label="Editor">
                  <code>
                    {[
                      'import { AccordionSidebar, AgentSidebar, EditorPanel } from "./panels";',
                      'import { WorkspaceShell } from "./WorkspaceShell";',
                      "",
                      'const activeFile = "IdeExample.tsx";',
                      "",
                      "export default function IdeExample() {",
                      "  const checks = usePackageChecks();",
                      '  const agentMode = "review";',
                      "",
                      "  return (",
                      "    <WorkspaceShell",
                      '      title="Density examples"',
                      "      activeFile={activeFile}",
                      "      status={checks.status}",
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
                      "      <AgentSidebar",
                      "        mode={agentMode}",
                      '        context="examples"',
                      "      />",
                      "    </WorkspaceShell>",
                      "  );",
                      "}",
                    ].map((line, index) => (
                      <span key={`${index}-${line}`} style={styles.codeLine}>
                        <span style={styles.lineNumber}>{index + 1}</span>
                        <span>{line ? renderEditorLine(line) : " "}</span>
                      </span>
                    ))}
                  </code>
                </pre>
              </ScrollArea>
            </Panel>
            <ResizeRail orientation="horizontal" />
            <View
              role="region"
              layout="grid"
              padding={false}
              gap="none"
              style={styles.terminalPanel}
              aria-label="Terminal"
              depth="2"
            >
              <View
                layout="grid"
                align="center"
                gap="xl"
                padding={false}
                style={styles.terminalToolbar}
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
                  style={styles.terminalTabActions}
                >
                  <Button
                    type="button"
                    aria-label="New terminal"
                    size="sm"
                    emphasis="ghost-primary"
                    square
                  >
                    <Plus aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Split terminal"
                    size="sm"
                    emphasis="ghost-primary"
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
                    emphasis="ghost-primary"
                    square
                  >
                    <Trash2 aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Terminal layout"
                    size="sm"
                    emphasis="ghost-primary"
                    square
                  >
                    <Columns2 aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="More terminal actions"
                    size="sm"
                    emphasis="ghost-primary"
                    square
                  >
                    <Ellipsis aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                </View>
              </View>
              <Panel
                gap="none"
                padding={false}
                style={styles.terminalScrollPanel}
              >
                <ScrollArea orientation="both" style={styles.scrollArea}>
                  <pre style={styles.terminal}>
                    <code>
                      <span style={styles.codePrompt}>$ </span>pnpm --filter www
                      ts{"\n"}
                      <span style={styles.codeKeyword}>astro</span> sync
                      complete
                      {"\n"}
                      <span style={styles.codeKeyword}>tsc</span>{" "}
                      <span style={styles.codeFlag}>--noEmit</span>
                      {"\n"}
                      <span style={styles.codeSuccess}>Found 0 errors.</span>
                      {"\n\n"}
                      <span style={styles.codePrompt}>$ </span>pnpm --filter
                      examples lint{"\n"}
                      <span style={styles.codeSuccess}>
                        Checked 42 files. No warnings found.
                      </span>
                      {"\n\n"}
                      <span style={styles.codePrompt}>$ </span>pnpm --filter
                      examples test:examples{"\n"}
                      <span>✓ IDE command example renders (184 ms){"\n"}</span>
                      <span>
                        ✓ examples index lists public routes (103 ms){"\n"}
                      </span>
                      <span style={styles.codeSuccess}>
                        Tests: 18 passed, 18 total
                      </span>
                      {"\n\n"}
                      <span style={styles.codePrompt}>$ </span>git status
                      --short
                      {"\n"}
                      <span> M src/IdeExample.tsx{"\n"}</span>
                      <span style={styles.codePrompt}>$ </span>
                    </code>
                  </pre>
                </ScrollArea>
              </Panel>
            </View>
          </View>
          <ResizeRail orientation="vertical" />
          <Panel
            gap="none"
            style={styles.agentSidebar}
            aria-label="Agent chat"
            role="complementary"
            depth="3"
            padding={false}
          >
            <View
              layout="grid"
              padding={false}
              gap="none"
              style={styles.agentSidebarLayout}
            >
              <View
                orientation="horizontal"
                align="center"
                justify="between"
                gap="sm"
                padding={true}
                style={styles.agentHeader}
              >
                <Label emphasis="secondary" size="xs">
                  Agent
                </Label>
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
                    emphasis="ghost-primary"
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
                    emphasis="ghost-primary"
                    square
                  >
                    <Ellipsis aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                </View>
              </View>
              <Panel
                scroll
                depth="3"
                padding={false}
                scrollAnchor="bottom"
                showReturnToBottom
                gap="3xl"
                style={styles.agentTranscript}
              >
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
                            emphasis="ghost-primary"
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
                            emphasis="ghost-primary"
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
              </Panel>
              <form
                style={styles.agentComposer}
                onSubmit={(event) => {
                  event.preventDefault();
                }}
              >
                <ChatInput
                  aria-label="Ask agent"
                  defaultValue="Turn this into a launch checklist"
                  emphasis="ghost-primary"
                  size="sm"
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
                        defaultValue="sonnet"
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
          </Panel>
        </View>
        <Panel padding={false} border="border" emphasis="ghost-tertiary">
          <Toolbar
            aria-label="IDE status"
            size="sm"
            padding={true}
            childrenStart={
              <View
                layout="flex"
                style={styles.inlineLayout}
                orientation="horizontal"
                align="center"
                gap="xs"
                padding={false}
              >
                <View
                  layout="flex"
                  style={styles.inlineLayout}
                  orientation="horizontal"
                  align="center"
                  gap="xs"
                  padding={false}
                >
                  <GitBranch aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Label size="xs">main</Label>
                </View>
                <View
                  layout="flex"
                  style={styles.inlineLayout}
                  orientation="horizontal"
                  align="center"
                  gap="xs"
                  padding={false}
                >
                  <Check aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Label size="xs">Formatting</Label>
                </View>
              </View>
            }
            childrenEnd={
              <Bell aria-label="Notifications" size={14} strokeWidth={1.75} />
            }
            childrenMiddle={
              <>
                <View
                  layout="flex"
                  style={styles.inlineLayout}
                  orientation="horizontal"
                  align="center"
                  gap="xs"
                  padding={false}
                >
                  <CircleX aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Label size="xs">0</Label>
                  <TriangleAlert
                    aria-hidden="true"
                    size={14}
                    strokeWidth={1.75}
                  />
                  <Label size="xs">5</Label>
                </View>
                <View
                  layout="flex"
                  style={styles.inlineLayout}
                  orientation="horizontal"
                  align="center"
                  gap="xs"
                  padding={false}
                >
                  <UserRound aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Label size="xs">Live collab</Label>
                </View>
                <View
                  layout="flex"
                  style={styles.inlineLayout}
                  orientation="horizontal"
                  align="center"
                  gap="xs"
                  padding={false}
                >
                  <Database aria-hidden="true" size={14} strokeWidth={1.75} />
                  <Label size="xs">Connect</Label>
                </View>
              </>
            }
          />
        </Panel>
      </View>
    </Panel>
  );
}

const styles = {
  inlineLayout: {
    width: "auto",
  },
  shellLayout: {
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    flex: "1 1 auto",
    minHeight: 0,
  },
  shell: {
    aspectRatio: "16 / 9",
    boxSizing: "border-box",
    width: "100%",
    overflow: "hidden",
    color: "var(--dn-color-text)",
  },
  windowToolbar: {
    borderBottom: "1px solid var(--dn-color-border)",
    padding: "0.375rem 0.625rem",
  },
  projectButton: {
    marginLeft: "0.375rem",
  },
  toolbarSearch: {
    width: "min(26rem, 100%)",
  },
  searchInput: {
    width: "100%",
  },
  workspace: {
    gridTemplateColumns: "3rem 15rem auto minmax(26rem, 1fr) auto 17rem",
    minHeight: 0,
    overflowX: "auto",
  },
  sidebarLayout: {
    gridTemplateRows: "minmax(0, 1fr)",
    flex: "1 1 auto",
    minHeight: 0,
  },
  sidebar: {
    minWidth: "15rem",
    minHeight: 0,
    overflow: "hidden",
  },
  globalNavigation: {
    borderRight: "1px solid var(--dn-color-border)",
  },
  accordionPanel: {
    padding: "0.375rem 0 0.5rem 0.25rem",
  },
  fileRow: {
    width: "100%",
    justifyContent: "flex-start",
    borderRadius: 0,
    textAlign: "left",
  },
  editorPanel: {
    gridTemplateRows: "auto minmax(0, 1fr) auto 9rem",
    minWidth: "26rem",
    minHeight: 0,
  },
  editorTabsBar: {
    gridTemplateColumns: "minmax(0, 1fr) auto",
    borderBottom: "1px solid var(--dn-color-border)",
  },
  tabStrip: {
    minWidth: 0,
    overflowX: "auto",
    overflowY: "hidden",
  },
  pageTabs: {
    width: "max-content",
    maxWidth: "none",
  },
  tabActions: {
    flex: "0 0 auto",
    padding: "0 0.5rem",
  },
  editor: {
    margin: 0,
    padding: "1rem",
    color: "#d7dde8",
    fontFamily: "var(--font-mono, monospace)",
    fontSize: "var(--dn-size-xs-font)",
    lineHeight: 1.6,
  },
  // ScrollArea needs a shrinkable parent to remain bounded by the editor grid row.
  editorScrollPanel: {
    minHeight: 0,
    overflow: "hidden",
  },
  scrollArea: {
    height: "100%",
    width: "100%",
  },
  // Keep code lines as phrasing content so the editor remains valid pre/code markup.
  codeLine: {
    display: "grid",
    gap: 0,
    gridTemplateColumns: "3rem minmax(0, 1fr)",
    minWidth: "max-content",
  },
  lineNumber: {
    paddingRight: "1rem",
    color: "color-mix(in srgb, var(--dn-color-text) 38%, transparent)",
    textAlign: "right",
    userSelect: "none",
  },
  terminalPanel: {
    gridTemplateRows: "auto minmax(0, 1fr)",
    minHeight: 0,
    overflow: "hidden",
  },
  terminalToolbar: {
    gridTemplateColumns: "minmax(0, 1fr) auto",
    minWidth: 0,
    borderBottom: "1px solid var(--dn-color-border)",
  },
  terminalTabActions: {
    flex: "0 0 auto",
  },
  terminal: {
    margin: 0,
    padding: "0.75rem",
    color: "#d7dde8",
    fontFamily: "var(--font-mono, monospace)",
    fontSize: "var(--dn-size-xs-font)",
    lineHeight: 1.5,
  },
  // The terminal shares the editor's bounded-scroll pattern below its fixed toolbar.
  terminalScrollPanel: {
    minHeight: 0,
    overflow: "hidden",
  },
  codeKeyword: {
    color: "#ff5f7a",
  },
  codeIdentifier: {
    color: "#9b7cff",
  },
  codeTag: {
    color: "#4ea1ff",
  },
  codeAttribute: {
    color: "#b58cff",
  },
  codeString: {
    color: "#7cc7ff",
  },
  codePrompt: {
    color: "#b58cff",
  },
  codeFlag: {
    color: "#4ea1ff",
  },
  codeSuccess: {
    color: "#7bd88f",
  },
  tabPanel: {
    padding: "0.75rem",
    color: "color-mix(in srgb, var(--dn-color-text) 64%, transparent)",
  },
  agentSidebarLayout: {
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    flex: "1 1 auto",
    minHeight: 0,
  },
  agentSidebar: {
    minWidth: "17rem",
    minHeight: 0,
  },
  agentHeader: {
    borderBottom: "1px solid var(--dn-color-border)",
  },
  agentTranscript: {
    minHeight: 0,
    overflow: "auto",
    padding: "0.75rem",
  },
  agentComposer: {
    borderTop: "1px solid var(--dn-color-border)",
  },
  globalNavFooter: {
    justifyItems: "center",
  },
} as const;
