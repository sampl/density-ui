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
import { ExampleContextMeter } from "../ExampleContextMeter";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { exampleWorkspaceColumns } from "../exampleWorkspaceColumns";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "../document-tabs.css";
import "../example-app-root.css";
import "./ai-chat-app.css";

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
  {
    author: "user",
    text: "What should we check on the homepage before handing it off?",
    time: "10:48 AM",
  },
  {
    author: "agent",
    text: "Check the first heading, the alpha signup link, and the example cards at both desktop and phone widths.",
    time: "10:48 AM",
  },
  {
    author: "user",
    text: "Give the docs reviewer something more specific than checking routes.",
    time: "10:49 AM",
  },
  {
    author: "agent",
    text: "Open the installation guide, follow its first example from a clean project, and check that the sidebar and next-page link agree.",
    time: "10:49 AM",
  },
  {
    author: "user",
    text: "Can we make the example review manageable for one person?",
    time: "10:50 AM",
  },
  {
    author: "agent",
    text: "Pick one example per layout: a dashboard, a split-pane workspace, and an editor. Check scrolling and keyboard focus in each.",
    time: "10:50 AM",
  },
  {
    author: "user",
    text: "Where should reviewers put screenshots?",
    time: "10:51 AM",
  },
  {
    author: "agent",
    text: "Attach each screenshot to its checklist item with the page name, viewport size, and a sentence about what needs attention.",
    time: "10:51 AM",
  },
  {
    author: "user",
    text: "Add a line for the final build check.",
    time: "10:52 AM",
  },
  {
    author: "agent",
    text: "Build the site from the review branch, then open the generated homepage and installation guide to verify their styles and links.",
    time: "10:52 AM",
  },
  {
    author: "user",
    text: "Keep the handoff to one paragraph.",
    time: "10:53 AM",
  },
  {
    author: "agent",
    text: "The website and docs preview is ready for alpha review. Please check the homepage, installation guide, and assigned examples, then leave any issues and screenshots on the checklist before the final build review.",
    time: "10:53 AM",
  },
];

export default function AiChatAppExample() {
  const sidebarId = useId();
  const notebookId = useId();
  const [{ sidebar, notebook }, setPaneSize] =
    useExamplePaneSizes("ai-chat-app");
  const controlsId = useId();
  const [environment, setEnvironment] = useState("local");
  const [branch, setBranch] = useState("main");
  const [model, setModel] = useState("claude-sonnet-5-5");
  const [messageDraft, setMessageDraft] = useState(
    "Turn this into a launch checklist",
  );

  return (
    <View
      rows={["fill"]}
      overflowX="auto"
      className="example-app-root"
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding="none"
      // eslint-disable-next-line examples/no-raw-styles -- Apply saved chat and notebook widths while both panes keep their minimum sizes.
      style={{
        gridTemplateColumns: exampleWorkspaceColumns(
          { minRem: 12, defaultRem: 15, width: sidebar },
          20,
          { minRem: 16, defaultRem: 20, width: notebook },
        ),
      }}
      aria-label="AI chat example"
    >
      {/* eslint-disable-next-line examples/no-layout-html-elements -- The chat navigation is a native complementary landmark. */}
      <aside
        id={sidebarId}
        aria-label="Chat sidebar"
        className="ai-chat-sidebar"
      >
        <View
          padding="md"
          aria-label="Chat navigation"
          depth={-1}
          layout="grid"
          border="border"
          height="full"
          gap="none"
          rows={["auto", "fill", "auto"]}
        >
          <View
            padding="md"
            border="none"
            role="group"
            aria-label="Chat sidebar header"
            depth={-1}
            gap="xs"
          >
            <List
              gap="md"
              items={actionRows.map(({ label, icon: ActionIcon }) => ({
                id: label,
                kind: "action",
                title: label,
                childrenStart: (
                  <ActionIcon aria-hidden="true" size={16} strokeWidth={1.75} />
                ),
              }))}
            />
            <Separator />
          </View>
          <View
            border="none"
            scroll
            depth={-1}
            padding="md"
            className="ai-chat-sidebar-navigation"
          >
            <View gap="xl" padding="none">
              {chatFolders.map((folder) => (
                <List
                  key={folder.title}
                  aria-label={folder.title}
                  items={[
                    {
                      id: `folder-${folder.title}`,
                      kind: "action",
                      title: folder.title,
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
                      title: chat,
                      childrenStart: (
                        <span
                          aria-hidden="true"
                          className="ai-chat-item-indent"
                        />
                      ),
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
            padding="none"
          >
            <Separator />
            <List
              items={[
                {
                  id: "profile",
                  kind: "action",
                  title: "Karl Lagerfeld",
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
        padding="none"
        gap="none"
        rows={["auto", "fill"]}
        className="ai-chat-panel"
      >
        <View border="none" depth={0} padding="none">
          <View
            padding="md"
            aria-label="Chat header"
            size="sm"
            orientation="horizontal"
            align="center"
            justify="between"
            border="none"
            gap="xl"
          >
            <View
              padding="md"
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
              padding="md"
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
            </View>
          </View>
        </View>
        <View
          className="ai-chat-body"
          width="auto"
          height="full"
          padding="none"
          gap="none"
        >
          <View
            border="none"
            depth={0}
            scroll
            padding="none"
            scrollAnchor="bottom"
            showReturnToBottom
            height="full"
            flex="fill"
          >
            <View align="center">
              <View
                layout="grid"
                padding="lg"
                gap="3xl"
                className="ai-chat-messages-content"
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
                    padding={message.author === "user" ? "md" : undefined}
                  >
                    {message.text}
                  </ChatMessage>
                ))}
              </View>
            </View>
          </View>
          <Fade
            depth={0}
            direction="fade-out-bottom"
            className="ai-chat-composer-fade"
            size="9rem"
          >
            <View height="full" align="center" justify="end">
              <form
                className="ai-chat-composer"
                onSubmit={(event) => {
                  event.preventDefault();
                }}
              >
                <ChatInput
                  aria-label="Message"
                  value={messageDraft}
                  onChange={(event) => setMessageDraft(event.target.value)}
                  emphasis="secondary"
                  submitEmphasis="primary"
                  size="sm"
                  childrenStart={
                    <View
                      align="center"
                      gap="xs"
                      orientation="horizontal"
                      wrap
                      padding="none"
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
                            title: "Local",
                            childrenStart: (
                              <Laptop
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                            ),
                          },
                          {
                            value: "cloud",
                            title: "Cloud",
                            childrenStart: (
                              <Cloud
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                            ),
                          },
                        ]}
                      />
                      <Text id={`${controlsId}-branch`} hidden>
                        Branch
                      </Text>
                      <Select
                        aria-labelledby={`${controlsId}-branch`}
                        value={branch}
                        onValueChange={(value) => {
                          if (typeof value === "string") setBranch(value);
                        }}
                        appearance="ghost"
                        emphasis="tertiary"
                        size="sm"
                        items={[
                          {
                            value: "main",
                            title: "main",
                            childrenStart: (
                              <GitBranch
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                            ),
                          },
                          {
                            value: "alpha",
                            title: "alpha-launch",
                            childrenStart: (
                              <GitBranch
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                            ),
                          },
                          {
                            value: "docs",
                            title: "docs-refresh",
                            childrenStart: (
                              <GitBranch
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.75}
                              />
                            ),
                          },
                        ]}
                      />
                      <Text id={`${controlsId}-model`} hidden>
                        Model
                      </Text>
                      <Select
                        aria-labelledby={`${controlsId}-model`}
                        value={model}
                        onValueChange={(value) => {
                          if (typeof value === "string") setModel(value);
                        }}
                        appearance="ghost"
                        emphasis="tertiary"
                        size="sm"
                        items={[
                          {
                            value: "claude-sonnet-5-5",
                            title: "Claude Sonnet 5.5",
                          },
                          {
                            value: "claude-opus-5-5",
                            title: "Claude Opus 5.5",
                          },
                          { value: "gpt-6-astra", title: "GPT-6 Astra" },
                          { value: "gpt-6-1-sol", title: "GPT-6.1 Sol" },
                          { value: "gemini-4-argon", title: "Gemini 4 Argon" },
                        ]}
                      />
                    </View>
                  }
                  childrenEnd={
                    <View
                      align="center"
                      gap="xs"
                      orientation="horizontal"
                      padding="none"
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
            </View>
          </Fade>
        </View>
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
      {/* eslint-disable-next-line examples/no-layout-html-elements -- The notebook is a native complementary landmark. */}
      <aside
        id={notebookId}
        aria-label="Notebook preview"
        role="complementary"
        className="ai-chat-notebook-sidebar"
      >
        <View
          border="none"
          depth={-1}
          orientation="vertical"
          padding="none"
          height="full"
          className="ai-chat-notebook-panel"
          gap="none"
        >
          <View
            className="document-tab-strip"
            orientation="horizontal"
            align="center"
            gap="xs"
            depth={0}
            border="none"
            padding="none"
          >
            <Tabs
              listProps={{ "aria-label": "Document tabs" }}
              value="launch-plan"
              items={documentTabs}
              tabStyle="button"
              radius="full"
              equalWidth={{ maxWidth: "11rem" }}
              gap="xs"
              size="md"
              padding="none"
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
          <View border="none" depth={0} scroll padding="none" flex="grow">
            <Content
              as="article"
              size="sm"
              className="ai-chat-notebook-article"
            >
              <View
                layout="grid"
                padding="lg"
                gap="3xl"
                className="ai-chat-notebook-content"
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
                <p className="ai-chat-notebook-last-paragraph">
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
