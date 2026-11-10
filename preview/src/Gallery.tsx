import { useEffect, useId, useMemo, useState } from "react";
import {
  Breadcrumb,
  Button,
  Command,
  getDensityDebugMode,
  ListItem,
  Select,
  Separator,
  setDensityDebugMode,
  Toggle,
  Tooltip,
  View,
} from "density-ui/react";
import { Search } from "./Search";
import { alphabetizedBuiltComponents, builtComponents } from "./componentIndex";
import { ComponentPreview } from "./ComponentPreview";

const LinkListItem = ListItem as React.ElementType;

type ColorMode = "light" | "dark" | "system";

const colorModeItems: { value: ColorMode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

function getComponentIdFromHash() {
  const componentId = window.location.hash.replace(/^#\/?/, "");
  return builtComponents.some((component) => component.id === componentId)
    ? componentId
    : alphabetizedBuiltComponents[0]?.id;
}

export function Gallery() {
  const [colorMode, setColorMode] = useState<ColorMode>("dark");
  const [isDebugMode, setIsDebugMode] = useState(getDensityDebugMode);
  const colorModeLabelId = useId();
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
    const systemPreference =
      colorMode === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : undefined;
    const applyColorMode = () => {
      document.body.dataset.dnColorMode =
        colorMode === "system"
          ? systemPreference?.matches
            ? "dark"
            : "light"
          : colorMode;
    };

    applyColorMode();
    systemPreference?.addEventListener("change", applyColorMode);
    return () => {
      systemPreference?.removeEventListener("change", applyColorMode);
      delete document.body.dataset.dnColorMode;
    };
  }, [colorMode]);

  useEffect(() => {
    const originalDebugMode = getDensityDebugMode();
    setDensityDebugMode(isDebugMode);
    return () => setDensityDebugMode(originalDebugMode);
  }, [isDebugMode]);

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
      <View
        border="none"
        aria-label="Components"
        depth={-1}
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
      </View>
      <View
        border="none"
        depth={0}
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
            <View orientation="horizontal" align="center" padding={false} wrap>
              <Breadcrumb
                items={[
                  { label: activeComponent.category },
                  { label: activeComponent.name },
                ]}
              />
              <View
                orientation="horizontal"
                align="center"
                gap="sm"
                padding={false}
                style={{ marginInlineStart: "auto", width: "auto" }}
              >
                <Tooltip
                  content="Jump to a component (⌘K / Ctrl+K)"
                  trigger={
                    <Button
                      aria-label="Jump to a component"
                      appearance="ghost"
                      emphasis="primary"
                      onClick={() => setIsCommandOpen(true)}
                      size="sm"
                      square
                    >
                      <Search />
                    </Button>
                  }
                />
                <span id={colorModeLabelId} hidden>
                  Color mode
                </span>
                <Select
                  aria-labelledby={colorModeLabelId}
                  items={colorModeItems}
                  size="sm"
                  value={colorMode}
                  onValueChange={(value) => {
                    const item = colorModeItems.find(
                      (item) => item.value === value,
                    );
                    if (item) setColorMode(item.value);
                  }}
                />
                <Toggle
                  size="sm"
                  pressed={isDebugMode}
                  onPressedChange={setIsDebugMode}
                >
                  Debug mode
                </Toggle>
              </View>
            </View>
            <Separator padding="lg" />
            <ComponentPreview id={activeComponent.id} />
          </article>
        ) : null}
      </View>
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
