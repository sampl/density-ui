import {
  Button,
  ChatInput,
  ChatMessage,
  Content,
  Fade,
  List,
  Separator,
  Select,
  Tabs,
  View,
  type ChatMessageAuthor,
  Text,
} from "density-ui/react";
import { useId, useState } from "react";
import {
  Cloud,
  Copy,
  FileText,
  Folder,
  GitBranch,
  Laptop,
  Mic,
  MessageSquarePlus,
  MoreHorizontal,
  PanelRight,
  Plug,
  Plus,
  Search,
  Settings,
  RefreshCw,
  Share2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { ExampleContextMeter } from "./ExampleContextMeter";
import { ExampleResizeRail } from "./ExampleResizeRail";
import { exampleWorkspaceColumns } from "./exampleWorkspaceColumns";
import { useExamplePaneSizes } from "./useExamplePaneSizes";
import "./document-tabs.css";
import "./example-app-root.css";

const documentTabs = [
  {
    id: "launch-plan",
    label: "Launch plan",
    childrenStart: <FileText aria-hidden="true" size={16} />,
    dismissable: true,
  },
];

const actionRows: Array<{ label: string; icon: LucideIcon }> = [
  { label: "New chat", icon: MessageSquarePlus },
  { label: "Plugins", icon: Plug },
  { label: ["Automation", "s"].join(""), icon: Sparkles },
];

const chatFolders = [
  {
    title: "Work",
    chats: [
      "Launch plan",
      "Customer notes",
      "Bug triage",
      "Release notes",
      "Support handoff",
      "Roadmap review",
    ],
  },
  {
    title: "Research",
    chats: [
      "Research brief",
      "Pricing notes",
      "Docs cleanup",
      "Interview themes",
      "Search patterns",
      "Accessibility audit",
    ],
  },
  {
    title: "Personal",
    chats: ["Reading list", "Weekly review", "Meal ideas", "Travel packing"],
  },
];

const messages: Array<{
  author: ChatMessageAuthor;
  text: string;
  time: string;
}> = [
  {
    author: "user",
    text: "Draft a concise launch checklist for the private alpha.",
    time: "10:42 AM",
  },
  {
    author: "agent",
    text: "Start with the release notes, homepage proofread, smoke test, and customer email draft.",
    time: "10:42 AM",
  },
  {
    author: "user",
    text: "Keep it focused on the website and docs.",
    time: "10:43 AM",
  },
  {
    author: "agent",
    text: "Then the checklist is: verify docs routes, review examples, build the site, and prepare one short announcement.",
    time: "10:43 AM",
  },
  {
    author: "user",
    text: "Can you group it into steps I can complete this afternoon?",
    time: "10:44 AM",
  },
  {
    author: "agent",
    text: "First, check the docs and examples. Next, run the production build. Finally, proofread the announcement and queue the email draft.",
    time: "10:44 AM",
  },
  {
    author: "user",
    text: "Add a final handoff step for the team.",
    time: "10:45 AM",
  },
  {
    author: "agent",
    text: "Finish by posting the checklist and preview link in the team channel, then note any remaining review owners.",
    time: "10:45 AM",
  },
  {
    author: "user",
    text: "Add a short status note so reviewers know what is ready now.",
    time: "10:46 AM",
  },
  {
    author: "agent",
    text: "Mark the docs and website preview ready for review, list the remaining example checks, and name the owner for each open item.",
    time: "10:46 AM",
  },
  {
    author: "user",
    text: "What should I include in the handoff message?",
    time: "10:47 AM",
  },
  {
    author: "agent",
    text: "Share the preview link, the completed checklist, the open review owners, and the time you need feedback by.",
    time: "10:47 AM",
  },
];

export default function AiChatAppExample() {
  const sidebarId = useId();
  const notebookId = useId();
  const [{ sidebar, notebook }, setPaneSize] =
    useExamplePaneSizes("ai-chat-app");
  const controlsId = useId();
  const [environment, setEnvironment] = useState("local");

  return (
    <View
      className="example-app-root"
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding={false}
      style={{
        ...styles.shell,
        gridTemplateColumns: exampleWorkspaceColumns(
          { minRem: 12, defaultRem: 15, width: sidebar },
          20,
          { minRem: 16, defaultRem: 20, width: notebook },
        ),
      }}
      aria-label="AI chat example"
    >
      <aside id={sidebarId} aria-label="Chat sidebar" style={styles.sidebar}>
        <View
          aria-label="Chat navigation"
          depth={-1}
          layout="grid"
          border="border"
          style={styles.sidebarContent}
        >
          <View
            border="none"
            role="group"
            aria-label="Chat sidebar header"
            depth={-1}
          >
            <List
              gap="md"
              items={actionRows.map(({ label, icon: ActionIcon }) => ({
                id: label,
                kind: "action",
                label,
                childrenStart: (
                  <ActionIcon aria-hidden="true" size={16} strokeWidth={1.75} />
                ),
              }))}
            />
            <Separator padding="sm" style={styles.sidebarDivider} />
          </View>
          <View
            border="none"
            scroll
            depth={-1}
            padding={true}
            style={styles.sidebarNavigation}
          >
            <View gap="xl" padding={false}>
              {chatFolders.map((folder) => (
                <List
                  key={folder.title}
                  aria-label={folder.title}
                  items={[
                    {
                      id: `folder-${folder.title}`,
                      kind: "action",
                      label: folder.title,
                      emphasis: "secondary",
                      size: "xs",
                      childrenStart: (
                        <Folder
                          aria-hidden="true"
                          size={14}
                          strokeWidth={1.75}
                        />
                      ),
                    },
                    ...folder.chats.map((chat) => ({
                      id: chat,
                      kind: "action" as const,
                      label: chat,
                      childrenStart: <div style={styles.chatItemIndent} />,
                    })),
                  ]}
                />
              ))}
            </View>
          </View>
          <View
            border="none"
            role="group"
            aria-label="Chat sidebar footer"
            depth={-1}
            gap="md"
            padding={false}
          >
            <Separator />
            <List
              items={[
                {
                  id: "profile",
                  kind: "action",
                  label: "Karl Lagerfeld",
                  childrenStart: (
                    <Settings aria-hidden="true" size={16} strokeWidth={1.75} />
                  ),
                },
              ]}
            />
          </View>
        </View>
      </aside>
      <ExampleResizeRail
        label="Resize chat sidebar"
        controls={sidebarId}
        orientation="vertical"
        controlledSide="before"
        minRem={12}
        otherMinRem={20}
        onResize={(width) => setPaneSize("sidebar", width)}
      />
      <View
        role="main"
        layout="grid"
        padding={false}
        gap="none"
        style={styles.chatPanel}
      >
        <View border="none" depth={0} padding={false} style={styles.chatHeader}>
          <View
            aria-label="Chat header"
            size="sm"
            orientation="horizontal"
            align="center"
            justify="between"
            border="none"
            gap="xl"
          >
            <View
              className="example-bar-group"
              border="none"
              depth={0}
              orientation="horizontal"
            >
              <Button
                type="button"
                appearance="ghost"
                emphasis="primary"
                size="sm"
              >
                Launch plan
              </Button>
              <Button
                type="button"
                aria-label="Launch plan options"
                appearance="ghost"
                emphasis="primary"
                size="sm"
                square
              >
                <MoreHorizontal
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.75}
                />
              </Button>
            </View>
            <View
              className="example-bar-group"
              border="none"
              depth={0}
              aria-label="Chat tools"
              orientation="horizontal"
            >
              <Button
                type="button"
                aria-label="Search"
                appearance="ghost"
                emphasis="primary"
              >
                <Search aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
              <Button
                type="button"
                aria-label="Toggle notebook"
                appearance="ghost"
                emphasis="primary"
                square
              >
                <PanelRight aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
              <Button
                type="button"
                aria-label="Share"
                appearance="ghost"
                emphasis="primary"
                square
              >
                <Share2 aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
              <Button
                type="button"
                aria-label="Chat options"
                appearance="ghost"
                emphasis="primary"
                square
              >
                <MoreHorizontal
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.75}
                />
              </Button>
            </View>
          </View>
        </View>
        <div style={styles.chatBody}>
          <View
            border="none"
            depth={0}
            scroll
            padding={false}
            scrollAnchor="bottom"
            showReturnToBottom
            style={styles.messages}
          >
            <View
              layout="grid"
              padding={false}
              gap="3xl"
              style={styles.messagesContent}
            >
              {messages.map((message) => (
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
                        >
                          <Copy
                            aria-hidden="true"
                            size={14}
                            strokeWidth={1.75}
                          />
                        </Button>
                        <Button
                          aria-label="Refresh response"
                          appearance="ghost"
                          emphasis="primary"
                          size="xs"
                        >
                          <RefreshCw
                            aria-hidden="true"
                            size={14}
                            strokeWidth={1.75}
                          />
                        </Button>
                      </>
                    ) : undefined
                  }
                  padding={message.author === "user" ? true : undefined}
                >
                  {message.text}
                </ChatMessage>
              ))}
            </View>
          </View>
          <Fade
            depth={0}
            direction="fade-out-bottom"
            style={styles.composerFade}
          >
            <form
              style={styles.composer}
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <ChatInput
                aria-label="Message"
                defaultValue="Turn this into a launch checklist"
                emphasis="secondary"
                submitEmphasis="primary"
                size="sm"
                childrenStart={
                  <View
                    align="center"
                    gap="xs"
                    orientation="horizontal"
                    wrap
                    padding={false}
                  >
                    <Button
                      type="button"
                      aria-label="Add attachment"
                      appearance="ghost"
                      emphasis="primary"
                      size="sm"
                      square
                    >
                      <Plus aria-hidden="true" size={16} strokeWidth={1.75} />
                    </Button>
                    <Text id={`${controlsId}-environment`} hidden>
                      Environment
                    </Text>
                    <Select
                      aria-labelledby={`${controlsId}-environment`}
                      value={environment}
                      onValueChange={(value) => {
                        if (typeof value === "string") setEnvironment(value);
                      }}
                      appearance="ghost"
                      emphasis="tertiary"
                      size="sm"
                      items={[
                        {
                          value: "local",
                          label: (
                            <Text style={styles.pickerLabel}>
                              <Laptop
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                              Local
                            </Text>
                          ),
                        },
                        {
                          value: "cloud",
                          label: (
                            <Text style={styles.pickerLabel}>
                              <Cloud
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                              Cloud
                            </Text>
                          ),
                        },
                      ]}
                    />
                    <Text id={`${controlsId}-branch`} hidden>
                      Branch
                    </Text>
                    <Select
                      aria-labelledby={`${controlsId}-branch`}
                      defaultValue="main"
                      appearance="ghost"
                      emphasis="tertiary"
                      size="sm"
                      items={[
                        {
                          value: "main",
                          label: (
                            <Text style={styles.pickerLabel}>
                              <GitBranch
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                              main
                            </Text>
                          ),
                        },
                        {
                          value: "alpha",
                          label: (
                            <Text style={styles.pickerLabel}>
                              <GitBranch
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                              alpha-launch
                            </Text>
                          ),
                        },
                        {
                          value: "docs",
                          label: (
                            <Text style={styles.pickerLabel}>
                              <GitBranch
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                              docs-refresh
                            </Text>
                          ),
                        },
                      ]}
                    />
                    <Text id={`${controlsId}-model`} hidden>
                      Model
                    </Text>
                    <Select
                      aria-labelledby={`${controlsId}-model`}
                      defaultValue="claude-sonnet-5-5"
                      appearance="ghost"
                      emphasis="tertiary"
                      size="sm"
                      items={[
                        {
                          value: "claude-sonnet-5-5",
                          label: "Claude Sonnet 5.5",
                        },
                        {
                          value: "claude-opus-5-5",
                          label: "Claude Opus 5.5",
                        },
                        { value: "gpt-6-astra", label: "GPT-6 Astra" },
                        { value: "gpt-6-1-sol", label: "GPT-6.1 Sol" },
                        { value: "gemini-4-argon", label: "Gemini 4 Argon" },
                      ]}
                    />
                  </View>
                }
                childrenEnd={
                  <View
                    align="center"
                    gap="xs"
                    orientation="horizontal"
                    padding={false}
                  >
                    <Button
                      type="button"
                      aria-label="Start voice input"
                      appearance="ghost"
                      emphasis="primary"
                      size="sm"
                      square
                    >
                      <Mic aria-hidden="true" size={16} strokeWidth={1.75} />
                    </Button>
                    <ExampleContextMeter percent={68} />
                  </View>
                }
              />
            </form>
          </Fade>
        </div>
      </View>
      <ExampleResizeRail
        label="Resize notebook preview"
        controls={notebookId}
        orientation="vertical"
        controlledSide="after"
        minRem={16}
        otherMinRem={20}
        onResize={(width) => setPaneSize("notebook", width)}
      />
      <aside
        id={notebookId}
        aria-label="Notebook preview"
        role="complementary"
        style={styles.notebookSidebar}
      >
        <View
          border="none"
          depth={-1}
          orientation="vertical"
          padding={false}
          style={styles.notebookPanel}
        >
          <View
            className="document-tab-strip"
            orientation="horizontal"
            align="center"
            gap="xs"
            depth={-1}
            padding={false}
          >
            <Tabs
              className="document-tabs"
              listProps={{ "aria-label": "Document tabs" }}
              value="launch-plan"
              items={documentTabs}
              tabStyle="button"
              radius="full"
              equalWidth={{ maxWidth: "11rem" }}
              gap="xs"
              size="md"
              padding={false}
            />
            <Button
              aria-label="New tab"
              appearance="ghost"
              emphasis="secondary"
              size="md"
              square
            >
              <Plus aria-hidden="true" size={16} />
            </Button>
          </View>
          <View
            border="none"
            depth={0}
            scroll
            padding={false}
            style={styles.notebookPreview}
          >
            <Content as="article" size="sm" style={styles.notebookArticle}>
              <View
                layout="grid"
                padding={false}
                gap="3xl"
                style={styles.notebookContent}
              >
                <h2>Private alpha handoff</h2>
                <p>
                  The team can finish the website and documentation work this
                  afternoon, then share the preview with the remaining
                  reviewers.
                </p>
                <h3>Completion</h3>
                <p>
                  The docs pass and homepage proofread are ready for review. The
                  production build is queued, and the examples need one final
                  visual pass.
                </p>
                <ul>
                  <li>Verify every docs route and example link.</li>
                  <li>Run the production build and check the preview.</li>
                  <li>Proofread the announcement and customer email draft.</li>
                </ul>
                <h3>Open items by owner</h3>
                <p>
                  Sam owns the site preview, Mira is reviewing the examples, and
                  Jules is collecting final docs feedback. Each owner should add
                  a status update before the team handoff.
                </p>
                <p>
                  Next: verify routes, run the production build, and post the
                  checklist with the preview link in the team channel.
                </p>
                <h3>Risk review</h3>
                <p>
                  Primary risks are scoped to rendering jitter during extremely
                  long notebook messages, and a potential stale-search edge case
                  in chat folders when filters are active.
                </p>
                <ul>
                  <li>
                    Risk owner: fix stale-search with a debounce in the next
                    patch.
                  </li>
                  <li>
                    Mitigation: disable long-scroll anchors for the notebook
                    panel on resize.
                  </li>
                  <li>
                    Rollback path: revert the notebook pane feature flag if
                    regressions rise above threshold.
                  </li>
                </ul>
                <h3>Timeline</h3>
                <p>
                  Today: finish docs proofing, examples smoke checks, and
                  handoff drafting. Tomorrow: final review window, optional
                  polish pass, and deployment to staging.
                </p>
                <ol>
                  <li>Complete final docs route audit.</li>
                  <li>Validate message thread consistency at 1200 px width.</li>
                  <li>Post final status in team channel by 4:00 PM.</li>
                </ol>
                <h3>Notes</h3>
                <p style={styles.notebookLastParagraph}>
                  Keep this notebook in sync with the source control summary. If
                  the agent proposes a UI behavior change, add a one-line
                  rationale and a rollback note before continuing.
                </p>
              </View>
            </Content>
          </View>
        </View>
      </aside>
    </View>
  );
}

const styles = {
  shell: {
    gridTemplateRows: "minmax(0, 1fr)",
    overflowX: "auto",
  },
  sidebar: {
    position: "relative",
    minWidth: "12rem",
    minHeight: 0,
  },
  sidebarContent: {
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    height: "100%",
    minHeight: 0,
  },
  sidebarNavigation: {
    minHeight: 0,
  },
  sidebarDivider: {
    background: "var(--dn-color-border)",
  },
  chatItemIndent: {
    width: "14px",
  },
  chatPanel: {
    gridTemplateRows: "auto minmax(0, 1fr)",
    minWidth: "20rem",
    minHeight: 0,
  },
  notebookSidebar: {
    minWidth: "16rem",
    minHeight: 0,
  },
  notebookPanel: {
    height: "100%",
    minHeight: 0,
  },
  notebookPreview: {
    flex: "1 1 auto",
    minHeight: 0,
  },
  notebookArticle: {
    padding: 0,
  },
  notebookContent: {
    alignContent: "start",
    padding: "1rem",
  },
  notebookLastParagraph: {
    marginBottom: 0,
  },
  chatHeader: {
    position: "relative",
  },
  chatBody: {
    position: "relative",
    width: "100%",
    height: "100%",
    minWidth: 0,
    minHeight: 0,
  },
  messages: {
    height: "100%",
    minHeight: 0,
  },
  messagesContent: {
    alignContent: "start",
    maxWidth: "37.5rem",
    margin: "0 auto",
    padding: "1rem",
    paddingBottom: "7rem",
  },
  composerFade: {
    insetInline: "1px",
    width: "100%",
    "--dn-fade-size": "9rem",
  },
  composer: {
    alignSelf: "end",
    width: "100%",
    maxWidth: "37.5rem",
    margin: "0 auto",
    padding: "0.75rem 1rem 1rem",
  },
  // Select labels remain phrasing content inside the trigger and option text.
  pickerLabel: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.25rem",
  },
} as const;
