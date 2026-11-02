import { useEffect, useMemo, useState } from "react";
import {
  Breadcrumb,
  Button,
  Command,
  ListItem,
  Panel,
  Separator,
  Switch,
  Tooltip,
  View,
} from "density-ui/react";
import { Search } from "./Search";
import { alphabetizedBuiltComponents, builtComponents } from "./componentIndex";
import { ComponentPreview } from "./ComponentPreview";

const LinkListItem = ListItem as React.ElementType;

function getComponentIdFromHash() {
  const componentId = window.location.hash.replace(/^#\/?/, "");
  return builtComponents.some((component) => component.id === componentId)
    ? componentId
    : alphabetizedBuiltComponents[0]?.id;
}

export function Gallery() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeComponentId, setActiveComponentId] = useState(
    getComponentIdFromHash,
  );
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const activeComponent = builtComponents.find(
    (component) => component.id === activeComponentId,
  );

  useEffect(() => {
    const handleHashChange = () =>
      setActiveComponentId(getComponentIdFromHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    document.body.dataset.dnColorMode = isDarkMode ? "dark" : "light";
    return () => {
      delete document.body.dataset.dnColorMode;
    };
  }, [isDarkMode]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCommandOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const commandItems = useMemo(
    () => [
      {
        id: "components",
        label: "Components",
        items: alphabetizedBuiltComponents.map((component) => ({
          id: component.id,
          label: component.name,
          keywords: [component.id, component.category],
          onSelect: () => {
            window.location.hash = component.id;
          },
        })),
      },
    ],
    [],
  );

  return (
    <View
      aria-label="Component gallery"
      gap="none"
      orientation="horizontal"
      padding={false}
      style={{ alignItems: "stretch", minHeight: "100vh" }}
    >
      <Panel
        aria-label="Components"
        depth="2"
        gap="sm"
        padding
        scroll
        scrollbarVisibility="always"
        style={{
          height: "100vh",
          position: "sticky",
          top: 0,
          width: "fit-content",
        }}
      >
        <View
          orientation="horizontal"
          padding={false}
          style={{ justifyContent: "space-between" }}
          hoverVisibility="hover"
        >
          <Tooltip
            content="Jump to a component (⌘K / Ctrl+K)"
            trigger={
              <Button
                aria-label="Jump to a component"
                emphasis="ghost-primary"
                onClick={() => setIsCommandOpen(true)}
                size="sm"
                square
              >
                <Search aria-hidden="true" />
              </Button>
            }
          />
          <Switch
            aria-label="Dark mode"
            checked={isDarkMode}
            onCheckedChange={setIsDarkMode}
          />
        </View>
        <nav aria-label="All components">
          <View gap="2xs" padding={false}>
            {alphabetizedBuiltComponents.map((component) => (
              <LinkListItem
                active={component.id === activeComponentId}
                as="a"
                aria-current={
                  component.id === activeComponentId ? "page" : undefined
                }
                href={`#${component.id}`}
                key={component.id}
                title={component.name}
                size="sm"
                padding
              />
            ))}
          </View>
        </nav>
      </Panel>
      <Panel
        depth="1"
        aria-label="Component preview"
        padding
        scroll
        style={{ flex: "1 1 0", height: "100vh", minWidth: 0 }}
      >
        {activeComponent ? (
          <article key={activeComponent.id}>
            <h1
              style={{
                position: "absolute",
                width: 1,
                height: 1,
                padding: 0,
                margin: -1,
                overflow: "hidden",
                clip: "rect(0, 0, 0, 0)",
                whiteSpace: "nowrap",
              }}
            >
              {activeComponent.name}
            </h1>
            <Breadcrumb
              items={[
                { label: activeComponent.category },
                { label: activeComponent.name },
              ]}
            />
            <Separator padding="lg" />
            <ComponentPreview id={activeComponent.id} />
          </article>
        ) : null}
      </Panel>
      <Command
        inputValue={commandQuery}
        items={commandItems}
        onInputValueChange={setCommandQuery}
        onOpenChange={setIsCommandOpen}
        open={isCommandOpen}
        placeholder="Jump to a component…"
        title="Jump to component"
      />
    </View>
  );
}
