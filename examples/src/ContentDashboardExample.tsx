import {
  Avatar,
  Badge,
  Button,
  Content,
  Input,
  ListItem,
  Navigation,
  Panel,
  Textarea,
  Toolbar,
  View,
  Label,
} from "density-ui/react";
import { Check, Download, Globe, Plus } from "lucide-react";

const articles = [
  { title: "Homepage refresh", status: "Review", owner: "Mira", time: "10:24" },
  { title: "Release notes", status: "Draft", owner: "Sam", time: "09:40" },
  {
    title: "Customer story",
    status: "Scheduled",
    owner: "Lee",
    time: "Yesterday",
  },
  { title: "SEO audit", status: "Blocked", owner: "Nia", time: "Mon" },
  { title: "Pricing page FAQ", status: "Draft", owner: "Ari", time: "Fri" },
  { title: "Launch checklist", status: "Ready", owner: "Jules", time: "Aug 1" },
  {
    title: "Docs navigation update",
    status: "Review",
    owner: "Taylor",
    time: "Jul 30",
  },
  {
    title: "Product update email",
    status: "Draft",
    owner: "Noah",
    time: "Jul 29",
  },
  {
    title: "Q3 editorial calendar",
    status: "Ready",
    owner: "Mira",
    time: "Jul 28",
  },
  {
    title: "Integration guide",
    status: "Scheduled",
    owner: "Ari",
    time: "Jul 26",
  },
  {
    title: "Accessibility checklist",
    status: "Review",
    owner: "Nia",
    time: "Jul 24",
  },
  {
    title: "API migration notice",
    status: "Blocked",
    owner: "Lee",
    time: "Jul 22",
  },
];

const fields = [
  { label: "Title", value: "Homepage refresh" },
  { label: "Slug", value: "/articles/homepage-refresh" },
  { label: "Author", value: "Mira Chen" },
  { label: "Publish date", value: "August 12, 2026" },
];

const contentTabs = [
  { id: "articles", label: "Articles" },
  { id: "team", label: "Team" },
  { id: "settings", label: "Settings" },
];

export default function ContentDashboardExample() {
  return (
    <Panel border="border" gap="none" padding={false}>
      <section style={styles.shell} aria-label="Content dashboard CMS example">
        <header style={styles.topBar}>
          <Toolbar
            aria-label="Content toolbar"
            depth="1"
            size="sm"
            childrenStart={
              <Navigation
                aria-label="Content sections"
                activeId="articles"
                items={contentTabs}
              />
            }
            childrenEnd={
              <View
                align="center"
                gap="sm"
                orientation="horizontal"
                padding={false}
              >
                <Button type="button" size="sm" emphasis="secondary">
                  <Download aria-hidden="true" size={14} strokeWidth={1.75} />
                  Export
                </Button>
                <Button type="button" size="sm" emphasis="primary">
                  <Globe aria-hidden="true" size={14} strokeWidth={1.75} />
                  Publish
                </Button>
              </View>
            }
          />
        </header>
        <View layout="grid" padding={false} gap="none" style={styles.workspace}>
          <Panel
            style={styles.articleSidebar}
            aria-label="Articles"
            role="complementary"
            depth="2"
            padding={false}
          >
            <header style={styles.articleSidebarHeader}>
              <View layout="grid" gap="xl" padding={false}>
                <View
                  align="center"
                  gap="sm"
                  orientation="horizontal"
                  padding={false}
                >
                  <Panel depth="1" padding={false} style={styles.articleSearch}>
                    <Input
                      aria-label="Search articles"
                      emphasis="secondary"
                      placeholder="Search..."
                      size="sm"
                      style={styles.articleSearchInput}
                    />
                  </Panel>
                  <Button
                    type="button"
                    aria-label="Add article"
                    emphasis="ghost-primary"
                    square
                  >
                    <Plus aria-hidden="true" size={14} strokeWidth={1.75} />
                  </Button>
                </View>
              </View>
            </header>
            <Panel
              scroll
              orientation="vertical"
              gap="xl"
              style={styles.articleList}
            >
              {articles.map((article, index) => (
                <ListItem
                  key={article.title}
                  as="button"
                  type="button"
                  title={article.title}
                  subtitle={`${article.status} · ${article.owner} · Updated ${article.time}`}
                  depth={index === 0 ? "3" : undefined}
                />
              ))}
            </Panel>
          </Panel>
          <main style={styles.main}>
            <header style={styles.editorHeader}>
              <View
                align="center"
                gap="xs"
                orientation="horizontal"
                padding={false}
              >
                <Label as="strong" size="xs">
                  Edit article
                </Label>
                <Label emphasis="secondary" size="xs" style={styles.mutedText}>
                  <Check aria-hidden="true" size={12} strokeWidth={1.75} />
                  saved
                </Label>
              </View>
              <View
                layout="grid"
                gap="xl"
                padding={false}
                style={styles.headerActions}
              >
                <Button type="button">Cancel</Button>
                <Button type="button" emphasis="primary">
                  Save
                </Button>
              </View>
            </header>
            <form style={styles.form}>
              <Panel
                orientation="vertical"
                size="sm"
                gap="3xl"
                padding={false}
                style={styles.formFields}
              >
                {fields.map((field) => (
                  <Input
                    key={field.label}
                    label={field.label}
                    defaultValue={field.value}
                  />
                ))}
                <Textarea
                  label="Subtitle"
                  defaultValue="A compact refresh to help teams publish sharper launch content without leaving the CMS."
                  style={styles.shortTextArea}
                />
                <Textarea
                  label="Body"
                  defaultValue={`The homepage refresh tightens the story around dense, professional tools for product teams.\n\nThis draft updates the lead section, reorganizes proof points, and adds a clearer path from examples into documentation.`}
                  style={styles.bodyTextArea}
                />
                <label style={styles.thumbnailField}>
                  <Label emphasis="secondary" size="xs">
                    Thumbnail
                  </Label>
                  <input
                    type="file"
                    accept="image/*"
                    style={styles.fileInput}
                  />
                </label>
              </Panel>
            </form>
          </main>
          <Panel
            style={styles.previewPanel}
            aria-label="Article preview"
            role="complementary"
            depth="3"
            padding={false}
          >
            <header style={styles.previewHeader}>
              <View
                orientation="horizontal"
                align="center"
                justify="between"
                gap="none"
                padding={false}
              >
                <Label as="strong" size="xs">
                  Preview
                </Label>
                <View
                  align="center"
                  gap="sm"
                  orientation="horizontal"
                  padding={false}
                >
                  <Badge emphasis="secondary" size="xs">
                    Review
                  </Badge>
                </View>
              </View>
            </header>
            <Content as="article" size="sm" style={styles.previewArticle}>
              <Label emphasis="secondary" size="xs">
                Product updates
              </Label>
              <h2>Homepage refresh</h2>
              <p>
                A compact refresh to help teams publish sharper launch content
                without leaving the CMS.
              </p>
              <View
                align="center"
                gap="sm"
                orientation="horizontal"
                padding={false}
              >
                <Avatar
                  alt="Mira Chen"
                  fallback="MC"
                  size="sm"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&q=80"
                />
                <span>
                  <strong>Mira Chen</strong>
                  <br />
                  <Label emphasis="secondary">Content strategist</Label>
                </span>
              </View>
              <img
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80"
                alt=""
                style={styles.previewImage}
              />
              <p>
                The homepage refresh tightens the story around dense,
                professional tools for product teams.
              </p>
              <p>
                This draft updates the lead section, reorganizes proof points,
                and adds a clearer path from examples into documentation.
              </p>
              <h3>What is changing</h3>
              <p>
                The new structure leads with the product promise, follows with
                practical examples, and gives visitors a faster route to the
                documentation they need.
              </p>
              <h3>Why it matters</h3>
              <p>
                Clearer hierarchy helps product teams understand the value of
                the system before they choose a component or start an
                implementation.
              </p>
            </Content>
          </Panel>
        </View>
        <Panel padding={false} border="border" emphasis="ghost-tertiary">
          <Toolbar
            aria-label="Content dashboard status"
            size="sm"
            padding={true}
            childrenStart={<Label size="xs">Connected</Label>}
            childrenEnd={<Label size="xs">Production preview ready</Label>}
            childrenMiddle={
              <>
                <Label size="xs">4 unpublished edits</Label>
                <Label aria-hidden="true" size="xs">
                  ·
                </Label>
                <Label size="xs">Last sync 10:24 AM</Label>
              </>
            }
          />
        </Panel>
      </section>
    </Panel>
  );
}

// Native landmarks and the file label keep their semantic tags; layout components render div elements.
const styles = {
  shell: {
    display: "grid",
    gridTemplateRows: "auto 1fr auto",
    aspectRatio: "16 / 9",
    width: "100%",
    overflowX: "auto",
  },
  topBar: {
    borderBottom: "1px solid var(--dn-color-border)",
  },
  workspace: {
    gridTemplateColumns: "16rem minmax(20rem, 0.85fr) minmax(28rem, 1.15fr)",
    minHeight: 0,
  },
  articleSidebar: {
    display: "grid",
    gridTemplateRows: "auto 1fr",
    minWidth: "16rem",
    minHeight: 0,
    borderRight: "1px solid var(--dn-color-border)",
  },
  articleSidebarHeader: {
    padding: "0.75rem",
    borderBottom: "1px solid var(--dn-color-border)",
  },
  articleSearchInput: {
    minWidth: 0,
  },
  articleSearch: {
    flex: 1,
    minWidth: 0,
  },
  articleList: {
    display: "grid",
    alignContent: "start",
    minHeight: 0,
  },
  main: {
    display: "flex",
    flexDirection: "column",
    minWidth: "20rem",
    minHeight: 0,
  },
  editorHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "1rem",
    padding: "0.375rem 0.5rem",
    borderBottom: "1px solid var(--dn-color-border)",
  },
  headerActions: {
    width: "auto",
    gridTemplateColumns: "auto auto auto",
    marginLeft: "auto",
  },
  mutedText: {
    alignItems: "center",
    gap: "0.25rem",
    color: "color-mix(in srgb, var(--dn-color-text) 64%, transparent)",
    display: "inline-flex",
  },
  form: {
    minHeight: 0,
    overflow: "hidden",
    padding: "1rem",
  },
  formFields: {
    minHeight: 0,
    overflow: "hidden",
  },
  shortTextArea: {
    minHeight: "4rem",
    resize: "none",
  },
  bodyTextArea: {
    minHeight: "10rem",
    resize: "none",
  },
  thumbnailField: {
    display: "grid",
    gap: "0.375rem",
  },
  fileInput: {
    font: "inherit",
    color: "var(--dn-color-text)",
  },
  previewPanel: {
    display: "grid",
    gridTemplateRows: "auto 1fr",
    minWidth: "28rem",
    minHeight: 0,
    borderLeft: "1px solid var(--dn-color-border)",
  },
  previewHeader: {
    padding: "0.75rem",
    borderBottom: "1px solid var(--dn-color-border)",
  },
  previewArticle: {
    display: "grid",
    gap: "0.625rem",
    alignContent: "start",
    minHeight: 0,
    padding: "1rem",
    overflow: "hidden",
  },
  previewImage: {
    width: "100%",
    height: "12rem",
    objectFit: "cover",
    border: "1px solid var(--dn-color-border)",
  },
} as const;
