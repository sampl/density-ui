import { examplePortraits } from "./examplePortraits";
import {
  Avatar,
  Button,
  ChatInput,
  ChatMessage,
  Content,
  Fade,
  Input,
  ListItem,
  Panel,
  Separator,
  Select,
  Tabs,
  Toolbar,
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
  RefreshCw,
  Share2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import "./document-tabs.css";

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
    chats: ["Launch plan", "Customer notes", "Bug triage"],
  },
  {
    title: "Research",
    chats: ["Research brief", "Pricing notes", "Docs cleanup"],
  },
  {
    title: "Personal",
    chats: ["Reading list", "Weekly review"],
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
  const controlsId = useId();
  const [environment, setEnvironment] = useState("local");

  return (
    <Panel
      border="border"
      gap="none"
      padding={false}
      style={styles.shell}
      aria-label="AI chat example"
    >
      <View layout="grid" padding={false} gap="none" style={styles.shellLayout}>
        <aside style={styles.sidebar}>
          <Panel
            aria-label="Chat navigation"
            depth="2"
            orientation="vertical"
            border="border"
            style={styles.sidebarContent}
          >
            <Panel
              scroll
              depth="2"
              padding={true}
              style={styles.sidebarNavigation}
            >
              {actionRows.map((action) => {
                const ActionIcon = action.icon;

                return (
                  <ListItem
                    key={action.label}
                    as="button"
                    type="button"
                    title={action.label}
                    childrenStart={
                      <ActionIcon
                        aria-hidden="true"
                        size={16}
                        strokeWidth={1.75}
                      />
                    }
                  />
                );
              })}
              <Separator padding="sm" style={styles.sidebarDivider} />
              <View gap="xl" padding={false}>
                <Input
                  aria-label="Search chats"
                  emphasis="secondary"
                  placeholder="Search"
                  size="sm"
                />
                <View gap="xl" padding={false}>
                  {chatFolders.map((folder) => (
                    <View key={folder.title} gap="none" padding={false}>
                      <ListItem
                        as="button"
                        type="button"
                        title={folder.title}
                        emphasis="ghost-secondary"
                        size="xs"
                        childrenStart={
                          <Folder
                            aria-hidden="true"
                            size={14}
                            strokeWidth={1.75}
                          />
                        }
                      />
                      {folder.chats.map((chat) => (
                        <ListItem
                          key={chat}
                          as="button"
                          type="button"
                          title={chat}
                          childrenStart={<div style={styles.chatItemIndent} />}
                        />
                      ))}
                    </View>
                  ))}
                </View>
              </View>
            </Panel>
            <View gap="md" padding={false}>
              <Separator />
              <ListItem
                as="div"
                title="Karl Lagerfeld"
                subtitle="Pro workspace"
                childrenStart={
                  <Avatar
                    alt="Karl Lagerfeld"
                    fallback="KL"
                    size="lg"
                    src={examplePortraits[7].src}
                  />
                }
              />
            </View>
          </Panel>
        </aside>
        <View
          role="main"
          layout="grid"
          padding={false}
          gap="none"
          style={styles.chatPanel}
        >
          <Panel padding={false} style={styles.chatHeader}>
            <Toolbar
              aria-label="Chat header"
              size="sm"
              childrenStart={
                <Panel orientation="horizontal">
                  <Button type="button" emphasis="ghost-primary" size="sm">
                    Launch plan
                  </Button>
                  <Button
                    type="button"
                    aria-label="Launch plan options"
                    emphasis="ghost-primary"
                    size="sm"
                    square
                  >
                    <MoreHorizontal
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.75}
                    />
                  </Button>
                </Panel>
              }
              childrenEnd={
                <Panel aria-label="Chat tools" orientation="horizontal">
                  <Button
                    type="button"
                    aria-label="Search"
                    emphasis="ghost-primary"
                  >
                    <Search aria-hidden="true" size={16} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Toggle notebook"
                    emphasis="ghost-primary"
                    square
                  >
                    <PanelRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.75}
                    />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Share"
                    emphasis="ghost-primary"
                    square
                  >
                    <Share2 aria-hidden="true" size={16} strokeWidth={1.75} />
                  </Button>
                  <Button
                    type="button"
                    aria-label="Chat options"
                    emphasis="ghost-primary"
                    square
                  >
                    <MoreHorizontal
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.75}
                    />
                  </Button>
                </Panel>
              }
            />
          </Panel>
          <div style={styles.chatBody}>
            <Panel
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
                            emphasis="ghost-primary"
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
                            emphasis="ghost-primary"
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
            </Panel>
            <Fade
              depth="1"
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
                        emphasis="ghost-primary"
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
                        emphasis="ghost-tertiary"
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
                        emphasis="ghost-tertiary"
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
                        emphasis="ghost-tertiary"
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
                    <Button
                      type="button"
                      aria-label="Start voice input"
                      emphasis="ghost-primary"
                      size="sm"
                      square
                    >
                      <Mic aria-hidden="true" size={16} strokeWidth={1.75} />
                    </Button>
                  }
                />
              </form>
            </Fade>
          </div>
        </View>
        <aside
          aria-label="Notebook preview"
          role="complementary"
          style={styles.notebookSidebar}
        >
          <Panel
            depth="2"
            orientation="vertical"
            padding={false}
            style={styles.notebookPanel}
          >
            <View
              className="document-tab-strip"
              orientation="horizontal"
              align="center"
              gap="xs"
              depth="2"
              padding={false}
            >
              <Tabs
                className="document-tabs"
                listProps={{ "aria-label": "Document tabs" }}
                value="launch-plan"
                items={documentTabs}
                tabStyle="button"
                gap="xs"
                size="md"
                padding={false}
              />
              <Button
                aria-label="New tab"
                emphasis="ghost-secondary"
                size="md"
                square
              >
                <Plus aria-hidden="true" size={16} />
              </Button>
            </View>
            <Panel scroll padding={false} style={styles.notebookPreview}>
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
                    The docs pass and homepage proofread are ready for review.
                    The production build is queued, and the examples need one
                    final visual pass.
                  </p>
                  <ul>
                    <li>Verify every docs route and example link.</li>
                    <li>Run the production build and check the preview.</li>
                    <li>
                      Proofread the announcement and customer email draft.
                    </li>
                  </ul>
                  <h3>Open items by owner</h3>
                  <p>
                    Sam owns the site preview, Mira is reviewing the examples,
                    and Jules is collecting final docs feedback. Each owner
                    should add a status update before the team handoff.
                  </p>
                  <p>
                    Next: verify routes, run the production build, and post the
                    checklist with the preview link in the team channel.
                  </p>
                  <h3>Risk review</h3>
                  <p>
                    Primary risks are scoped to rendering jitter during
                    extremely long notebook messages, and a potential
                    stale-search edge case in chat folders when filters are
                    active.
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
                    <li>
                      Validate message thread consistency at 1200 px width.
                    </li>
                    <li>Post final status in team channel by 4:00 PM.</li>
                  </ol>
                  <h3>Notes</h3>
                  <p style={styles.notebookLastParagraph}>
                    Keep this notebook in sync with the source control summary.
                    If the agent proposes a UI behavior change, add a one-line
                    rationale and a rollback note before continuing.
                  </p>
                </View>
              </Content>
            </Panel>
          </Panel>
        </aside>
      </View>
    </Panel>
  );
}

const styles = {
  shellLayout: {
    gridTemplateColumns: "15rem minmax(20rem, 1fr) 20rem",
    flex: "1 1 auto",
    minHeight: 0,
  },
  shell: {
    aspectRatio: "16 / 9",
    overflowX: "auto",
  },
  sidebar: {
    position: "relative",
    minWidth: "15rem",
    minHeight: 0,
  },
  sidebarContent: {
    height: "100%",
    minHeight: 0,
  },
  sidebarNavigation: {
    flex: "1 1 auto",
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
    minWidth: "20rem",
    minHeight: 0,
    borderLeft: "1px solid var(--dn-color-border)",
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
