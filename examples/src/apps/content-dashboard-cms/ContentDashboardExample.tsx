import { examplePortraits } from "../../examplePortraits";
import {
  Avatar,
  Button,
  Content,
  Input,
  List,
  Navigation,
  ScrollArea,
  Textarea,
  View,
  Text,
} from "density-ui/react";
import { Download, Globe, Plus } from "lucide-react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import { useId, useState } from "react";
import "../example-app-root.css";
import "./content-dashboard.css";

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
  {
    title: "Partner spotlight",
    status: "Review",
    owner: "Sam",
    time: "Jul 21",
  },
  {
    title: "Support page refresh",
    status: "Draft",
    owner: "Nia",
    time: "Jul 20",
  },
  {
    title: "Getting started video",
    status: "Ready",
    owner: "Jules",
    time: "Jul 18",
  },
  {
    title: "Security overview",
    status: "Review",
    owner: "Taylor",
    time: "Jul 17",
  },
  {
    title: "Workspace setup guide",
    status: "Scheduled",
    owner: "Ari",
    time: "Jul 15",
  },
  {
    title: "Changelog archive",
    status: "Draft",
    owner: "Noah",
    time: "Jul 14",
  },
  {
    title: "Customer interview",
    status: "Review",
    owner: "Lee",
    time: "Jul 13",
  },
  {
    title: "Template gallery intro",
    status: "Ready",
    owner: "Mira",
    time: "Jul 11",
  },
  { title: "Import guide", status: "Blocked", owner: "Sam", time: "Jul 10" },
  {
    title: "Team permissions FAQ",
    status: "Draft",
    owner: "Taylor",
    time: "Jul 9",
  },
  {
    title: "July newsletter",
    status: "Scheduled",
    owner: "Noah",
    time: "Jul 8",
  },
  { title: "Glossary update", status: "Ready", owner: "Nia", time: "Jul 7" },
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
  const [fieldValues, setFieldValues] = useState(() =>
    Object.fromEntries(fields.map(({ label, value }) => [label, value])),
  );
  const [subtitle, setSubtitle] = useState(
    "A compact refresh to help teams publish sharper launch content without leaving the CMS.",
  );
  const [body, setBody] = useState(
    "The homepage refresh tightens the story around dense, professional tools for product teams.\n\nThis draft updates the lead section, reorganizes proof points, and adds a clearer path from examples into documentation.",
  );
  const [{ articles: articlesWidth, preview }, setPaneSize] =
    useExamplePaneSizes("content-dashboard-cms");
  // Native landmarks and the file label keep their semantic tags; layout components render div elements.
  return (
    <View
      aria-label="Content dashboard CMS example"
      role="region"
      rows={["auto", "fill", "auto"]}
      overflowX="auto"
      className="example-app-root"
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding="none"
    >
      {/* eslint-disable-next-line examples/no-layout-html-elements -- Keep the content toolbar inside the dashboard's native page header. */}
      <header>
        <View
          padding="md"
          aria-label="Content toolbar"
          role="group"
          depth={0}
          size="sm"
          orientation="horizontal"
          align="center"
          justify="between"
          border="block-end"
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
            padding="none"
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
        padding="none"
        gap="none"
        className="content-dashboard-workspace"
        // eslint-disable-next-line examples/no-raw-styles -- Apply both saved pane widths without changing the editor's minimum track.
        style={{
          gridTemplateColumns: workspaceColumns(articlesWidth, preview),
        }}
      >
        <View
          layout="grid"
          border="none"
          className="content-dashboard-article-sidebar"
          id={articlesId}
          aria-label="Articles"
          role="complementary"
          depth={0}
          gap="none"
          padding="none"
        >
          {/* eslint-disable-next-line examples/no-layout-html-elements -- The article controls form the native header of the sidebar. */}
          <header className="content-dashboard-article-sidebar-header">
            <View layout="grid" gap="xl" padding="none">
              <View
                align="center"
                gap="sm"
                orientation="horizontal"
                padding="none"
              >
                <View border="none" padding="none" flex="fill">
                  <Input
                    aria-label="Search articles"
                    emphasis="secondary"
                    placeholder="Search..."
                    size="md"
                    className="content-dashboard-article-search-input"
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
          <View
            padding="md"
            layout="grid"
            border="none"
            depth={0}
            scroll
            className="content-dashboard-article-list"
          >
            <List
              aria-label="Article list"
              gap="xl"
              items={articles.map((article, index) => ({
                id: article.title,
                kind: "action",
                title: article.title,
                subtitle: `${article.status} · ${article.owner} · Updated ${article.time}`,
                depth: index === 0 ? 1 : undefined,
              }))}
            />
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
        {/* eslint-disable-next-line examples/no-layout-html-elements -- The article editor is the dashboard's native main landmark. */}
        <main className="content-dashboard-main">
          {/* eslint-disable-next-line examples/no-layout-html-elements -- The edit actions belong to the editor's native section header. */}
          <header className="content-dashboard-editor-header">
            <Text as="strong" size="sm">
              Edit article
            </Text>
            <View
              layout="grid"
              gap="xl"
              padding="none"
              width="auto"
              columns={["auto", "auto", "auto"]}
            >
              <Button type="button">Cancel</Button>
              <Button type="button" emphasis="primary">
                Save
              </Button>
            </View>
          </header>
          <ScrollArea>
            <form className="content-dashboard-form">
              <View
                border="none"
                depth={0}
                orientation="vertical"
                size="sm"
                gap="3xl"
                padding="none"
              >
                {fields.map((field) => (
                  <Input
                    key={field.label}
                    label={field.label}
                    value={fieldValues[field.label]}
                    onChange={(event) => {
                      const { value } = event.target;
                      setFieldValues((current) => ({
                        ...current,
                        [field.label]: value,
                      }));
                    }}
                    size="md"
                  />
                ))}
                <Textarea
                  label="Subtitle"
                  size="md"
                  value={subtitle}
                  onChange={(event) => setSubtitle(event.target.value)}
                  className="content-dashboard-short-text-area"
                />
                <Textarea
                  label="Body"
                  size="md"
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  className="content-dashboard-body-text-area"
                />
                <label className="content-dashboard-thumbnail-field">
                  <Text emphasis="secondary" size="xs">
                    Thumbnail
                  </Text>
                  <input
                    type="file"
                    accept="image/*"
                    className="content-dashboard-file-input"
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
          layout="grid"
          border="none"
          rows={["auto", "fill"]}
          className="content-dashboard-preview-panel"
          id={previewId}
          aria-label="Article preview"
          role="complementary"
          depth={1}
          padding="none"
        >
          {/* eslint-disable-next-line examples/no-layout-html-elements -- Keep the preview title in its native section header. */}
          <header className="content-dashboard-preview-header">
            <Text as="strong" size="sm">
              Preview
            </Text>
          </header>
          <ScrollArea>
            <Content
              as="article"
              size="sm"
              className="content-dashboard-preview-article"
            >
              <h2>Homepage refresh</h2>
              <p>
                A compact refresh to help teams publish sharper launch content
                without leaving the CMS.
              </p>
              <View
                align="center"
                gap="sm"
                orientation="horizontal"
                padding="none"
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
                className="content-dashboard-preview-image"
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
      <View depth={0} padding="none" border="border" emphasis="tertiary">
        <View
          padding="md"
          aria-label="Content dashboard status"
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
            padding="none"
            gap="none"
          >
            <Text size="xs">Connected</Text>
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
          >
            <Text size="xs">4 unpublished edits</Text>
            <Text aria-hidden="true" size="xs">
              ·
            </Text>
            <Text size="xs">Last sync 10:24 AM</Text>
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
          >
            <Text size="xs">Production preview ready</Text>
          </View>
        </View>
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
