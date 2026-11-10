import { examplePortraits } from "../examplePortraits";
import {
  Avatar,
  Button,
  Content,
  Input,
  ListItem,
  Navigation,
  ScrollArea,
  Textarea,
  Toolbar,
  View,
  Text,
} from "density-ui/react";
import { Download, Globe, Plus } from "lucide-react";
import { ExampleResizeRail } from "./ExampleResizeRail";
import { useExamplePaneSizes } from "./useExamplePaneSizes";
import { useId } from "react";
import "./example-app-root.css";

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
  const articlesId = useId();
  const previewId = useId();
  const [{ articles: articlesWidth, preview }, setPaneSize] =
    useExamplePaneSizes("content-dashboard-cms");
  return (
    <View
      aria-label="Content dashboard CMS example"
      role="region"
      className="example-app-root"
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding={false}
      style={styles.shell}
    >
      <header style={styles.topBar}>
        <View
          aria-label="Content toolbar"
          role="group"
          depth={0}
          size="sm"
          orientation="horizontal"
          align="center"
          justify="between"
          border="none"
          gap="xl"
        >
          <Navigation
            aria-label="Content sections"
            activeId="articles"
            items={contentTabs}
          />
          <View
            className="example-bar-group"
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
        </View>
      </header>
      <View
        layout="grid"
        padding={false}
        gap="none"
        style={{
          ...styles.workspace,
          gridTemplateColumns: workspaceColumns(articlesWidth, preview),
        }}
      >
        <View
          border="none"
          style={styles.articleSidebar}
          id={articlesId}
          aria-label="Articles"
          role="complementary"
          depth={-1}
          gap="none"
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
                <View
                  border="none"
                  depth={0}
                  padding={false}
                  style={styles.articleSearch}
                >
                  <Input
                    aria-label="Search articles"
                    emphasis="secondary"
                    placeholder="Search..."
                    size="md"
                    style={styles.articleSearchInput}
                  />
                </View>
                <Button
                  type="button"
                  aria-label="Add article"
                  appearance="ghost"
                  emphasis="primary"
                  size="md"
                  square
                >
                  <Plus aria-hidden="true" size={14} strokeWidth={1.75} />
                </Button>
              </View>
            </View>
          </header>
          <View border="none" depth={0} scroll style={styles.articleList}>
            <View orientation="vertical" gap="xl" padding={false}>
              {articles.map((article, index) => (
                <ListItem
                  key={article.title}
                  as="button"
                  type="button"
                  title={article.title}
                  subtitle={`${article.status} · ${article.owner} · Updated ${article.time}`}
                  depth={index === 0 ? 1 : undefined}
                />
              ))}
            </View>
          </View>
        </View>
        <ExampleResizeRail
          label="Resize article list"
          controls={articlesId}
          orientation="vertical"
          controlledSide="before"
          minRem={12}
          otherMinRem={20}
          onResize={(width) => setPaneSize("articles", width)}
        />
        <main style={styles.main}>
          <header style={styles.editorHeader}>
            <Text as="strong" size="sm">
              Edit article
            </Text>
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
          <ScrollArea>
            <form style={styles.form}>
              <View
                border="none"
                depth={0}
                orientation="vertical"
                size="sm"
                gap="3xl"
                padding={false}
              >
                {fields.map((field) => (
                  <Input
                    key={field.label}
                    label={field.label}
                    defaultValue={field.value}
                    size="md"
                  />
                ))}
                <Textarea
                  label="Subtitle"
                  size="md"
                  defaultValue="A compact refresh to help teams publish sharper launch content without leaving the CMS."
                  style={styles.shortTextArea}
                />
                <Textarea
                  label="Body"
                  size="md"
                  defaultValue={`The homepage refresh tightens the story around dense, professional tools for product teams.\n\nThis draft updates the lead section, reorganizes proof points, and adds a clearer path from examples into documentation.`}
                  style={styles.bodyTextArea}
                />
                <label style={styles.thumbnailField}>
                  <Text emphasis="secondary" size="xs">
                    Thumbnail
                  </Text>
                  <input
                    type="file"
                    accept="image/*"
                    style={styles.fileInput}
                  />
                </label>
              </View>
            </form>
          </ScrollArea>
        </main>
        <ExampleResizeRail
          label="Resize article preview"
          controls={previewId}
          orientation="vertical"
          controlledSide="after"
          minRem={23}
          otherMinRem={20}
          onResize={(width) => setPaneSize("preview", width)}
        />
        <View
          border="none"
          style={styles.previewPanel}
          id={previewId}
          aria-label="Article preview"
          role="complementary"
          depth={1}
          padding={false}
        >
          <header style={styles.previewHeader}>
            <Text as="strong" size="sm">
              Preview
            </Text>
          </header>
          <ScrollArea>
            <Content as="article" size="sm" style={styles.previewArticle}>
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
                  src={examplePortraits[4].src}
                />
                <span>
                  <strong>Mira Chen</strong>
                  <br />
                  <Text emphasis="secondary">Content strategist</Text>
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
          </ScrollArea>
        </View>
      </View>
      <View depth={0} padding={false} border="border" emphasis="tertiary">
        <Toolbar
          aria-label="Content dashboard status"
          size="sm"
          padding={true}
          childrenStart={<Text size="xs">Connected</Text>}
          childrenEnd={<Text size="xs">Production preview ready</Text>}
          childrenMiddle={
            <>
              <Text size="xs">4 unpublished edits</Text>
              <Text aria-hidden="true" size="xs">
                ·
              </Text>
              <Text size="xs">Last sync 10:24 AM</Text>
            </>
          }
        />
      </View>
    </View>
  );
}

function workspaceColumns(articlesWidth?: number, previewWidth?: number) {
  // The default preview uses its original 1.15 share of the 2fr workspace.
  // Base it on the default article-list width so moving the left rail affects
  // only the editor and article list until the preview itself is adjusted.
  const defaultPreview = "max(28rem, calc((100% - 16rem - 2px) * 0.575))";
  const sideBudget = "max(44rem, calc(100% - 20rem - 2px))";
  const articlesTrack =
    articlesWidth === undefined
      ? "16rem"
      : `clamp(12rem, ${articlesWidth}px, calc(${sideBudget} - ${previewWidth === undefined ? defaultPreview : "23rem"}))`;
  const previewTrack =
    previewWidth === undefined
      ? defaultPreview
      : `clamp(23rem, ${previewWidth}px, calc(${sideBudget} - ${articlesTrack}))`;
  return `${articlesTrack} 1px minmax(20rem, 1fr) 1px ${previewTrack}`;
}

// Native landmarks and the file label keep their semantic tags; layout components render div elements.
const styles = {
  shell: {
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    overflowX: "auto",
  },
  topBar: {
    borderBottom: "1px solid var(--dn-color-border)",
  },
  workspace: {
    minHeight: 0,
  },
  articleSidebar: {
    display: "grid",
    gridTemplateRows: "auto 1fr",
    minWidth: "12rem",
    minHeight: 0,
  },
  articleSidebarHeader: {
    padding: "0.625rem",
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
    paddingBlockStart: 0,
  },
  main: {
    display: "grid",
    gridTemplateRows: "auto minmax(0, 1fr)",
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
  form: {
    padding: "1rem",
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
    gridTemplateRows: "auto minmax(0, 1fr)",
    minWidth: "23rem",
    minHeight: 0,
  },
  previewHeader: {
    padding: "0.75rem",
    borderBottom: "1px solid var(--dn-color-border)",
  },
  previewArticle: {
    display: "grid",
    gap: "0.625rem",
    alignContent: "start",
    padding: "1rem",
  },
  previewImage: {
    width: "100%",
    height: "12rem",
    objectFit: "cover",
    border: "1px solid var(--dn-color-border)",
  },
} as const;
