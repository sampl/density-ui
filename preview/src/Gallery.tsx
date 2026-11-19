import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import {
  Breadcrumb,
  Checkbox,
  Command,
  getDensityDebugMode,
  Input,
  List,
  ResizeRail,
  Select,
  Separator,
  setDensityDebugMode,
  Text,
  View,
} from "density-ui/react";
import { densityThemes } from "density-ui/theme";
import { alphabetizedBuiltComponents, builtComponents } from "./componentIndex";
import { ComponentPreview } from "./ComponentPreview";
import { Search } from "./Search";
import "./Gallery.css";

type ColorMode = "light" | "dark" | "system";

const systemColorQuery = "(prefers-color-scheme: dark)";
const minimumSidebarWidth = 96;
const maximumSidebarWidth = 400;
const maximumSidebarFraction = 0.6;
const sidebarResizeStep = 16;

const colorModeItems: { value: ColorMode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const themeItems = densityThemes.map(({ id, name }) => ({
  value: id,
  label: name,
}));

function getComponentIdFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  const componentId = hash === "list-item" ? "list" : hash;
  return builtComponents.some((component) => component.id === componentId)
    ? componentId
    : alphabetizedBuiltComponents[0]?.id;
}

export function Gallery() {
  const sidebarId = useId();
  const galleryPanes = useRef<HTMLDivElement>(null);
  const sidebar = useRef<HTMLDivElement>(null);
  const sidebarDrag = useRef<{
    pointerId: number;
    startX: number;
    startWidth: number;
  } | null>(null);
  const [sidebarWidth, setSidebarWidth] = useState<number>();
  const [sidebarLayout, setSidebarLayout] = useState({
    width: minimumSidebarWidth,
    maximum: maximumSidebarWidth,
  });
  const [theme, setTheme] = useState(densityThemes[0]);
  const [colorMode, setColorMode] = useState<ColorMode>("dark");
  const [systemColorMode, setSystemColorMode] = useState(() =>
    window.matchMedia?.(systemColorQuery).matches ? "dark" : "light",
  );
  const [previewContainer, setPreviewContainer] = useState<HTMLElement | null>(
    null,
  );
  const [isDebugMode, setIsDebugMode] = useState(getDensityDebugMode);
  const [activeComponentId, setActiveComponentId] = useState(
    getComponentIdFromHash,
  );
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const restoreSearchFocus = useRef(false);
  const activeComponent = builtComponents.find(
    (component) => component.id === activeComponentId,
  );

  const sidebarMinimum = Math.min(minimumSidebarWidth, sidebarLayout.maximum);
  const clampSidebarWidth = (width: number) =>
    Math.min(
      sidebarLayout.maximum,
      Math.max(sidebarMinimum, Math.round(width)),
    );
  const visibleSidebarWidth = clampSidebarWidth(
    sidebarWidth ?? sidebarLayout.width,
  );

  function endSidebarDrag(event: PointerEvent<HTMLDivElement>) {
    if (sidebarDrag.current?.pointerId === event.pointerId) {
      sidebarDrag.current = null;
    }
  }

  useEffect(() => {
    const panes = galleryPanes.current;
    const panel = sidebar.current;
    if (!panes || !panel || typeof ResizeObserver === "undefined") return;

    // Keep the accessible width in sync with the natural sidebar and viewport.
    const observer = new ResizeObserver(() => {
      const panesWidth = panes.getBoundingClientRect().width;
      if (!panesWidth) return;
      setSidebarLayout({
        width: Math.round(panel.getBoundingClientRect().width),
        maximum: Math.min(
          maximumSidebarWidth,
          Math.floor(panesWidth * maximumSidebarFraction),
        ),
      });
    });
    observer.observe(panes);
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleHashChange = () =>
      setActiveComponentId(getComponentIdFromHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const systemPreference = window.matchMedia?.(systemColorQuery);
    if (!systemPreference) return;
    const syncSystemColorMode = () =>
      setSystemColorMode(systemPreference.matches ? "dark" : "light");
    syncSystemColorMode();
    systemPreference.addEventListener("change", syncSystemColorMode);
    return () =>
      systemPreference.removeEventListener("change", syncSystemColorMode);
  }, []);

  useEffect(() => {
    // Toolbar menus and component search portal to the shell's appearance.
    const previousTheme = document.body.dataset.dnTheme;
    const previousColorMode = document.body.dataset.dnColorMode;
    document.body.dataset.dnTheme = densityThemes[0].id;
    document.body.dataset.dnColorMode = systemColorMode;
    return () => {
      if (previousTheme === undefined) delete document.body.dataset.dnTheme;
      else document.body.dataset.dnTheme = previousTheme;
      if (previousColorMode === undefined)
        delete document.body.dataset.dnColorMode;
      else document.body.dataset.dnColorMode = previousColorMode;
    };
  }, [systemColorMode]);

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

  useEffect(() => {
    if (isCommandOpen || !restoreSearchFocus.current) return;
    // Command has no registered dialog trigger in the toolbar.
    const frame = requestAnimationFrame(() => {
      restoreSearchFocus.current = false;
      searchInput.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [isCommandOpen]);

  const openSearch = () => {
    restoreSearchFocus.current = true;
    setIsCommandOpen(true);
  };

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
    <div className="gallery">
      {/* Keep the Theme and Color mode controls aligned with Examples Preview and Theme Preview. */}
      {/* Let the toolbar slots wrap to separate rows when they no longer fit side by side. */}
      <View
        className="gallery-toolbar"
        role="toolbar"
        aria-label="Component preview controls"
        border="border"
        depth={0}
        size="sm"
        orientation="horizontal"
        align="center"
        gap="none"
        wrap
      >
        <View
          orientation="horizontal"
          align="center"
          width="auto"
          padding={false}
          gap="none"
        >
          <Text as="h2" size="md" title>
            Component preview
          </Text>
          <Input
            ref={searchInput}
            id="gallery-component-search"
            aria-label="Jump to a component"
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
            title="Jump to a component (⌘K / Ctrl+K)"
            placeholder="Search..."
            emphasis="secondary"
            childrenStart={
              <label htmlFor="gallery-component-search">
                <Search />
              </label>
            }
            readOnly
            onClick={openSearch}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openSearch();
              }
            }}
          />
        </View>
        <View
          orientation="horizontal"
          align="center"
          justify="end"
          width="auto"
          padding={false}
          gap="none"
          wrap
        >
          <Select
            aria-label="Theme"
            items={themeItems}
            value={theme.id}
            onValueChange={(nextValue) => {
              const nextTheme = densityThemes.find(
                ({ id }) => id === nextValue,
              );
              if (!nextTheme) return;
              setTheme(nextTheme);
              if (!nextTheme.colorModes.includes("dark")) {
                setColorMode("light");
              }
            }}
          />
          <Select
            aria-label="Color mode"
            disabled={!theme.colorModes.includes("dark")}
            items={colorModeItems}
            value={colorMode}
            onValueChange={(nextValue) => {
              const item = colorModeItems.find(
                ({ value }) => value === nextValue,
              );
              if (item) setColorMode(item.value);
            }}
          />
          <Checkbox checked={isDebugMode} onCheckedChange={setIsDebugMode}>
            Debug
          </Checkbox>
        </View>
      </View>
      <View
        ref={galleryPanes}
        aria-label="Component gallery"
        gap="none"
        orientation="horizontal"
        padding={false}
        style={{ alignItems: "stretch", minHeight: 0 }}
      >
        <View
          ref={sidebar}
          id={sidebarId}
          border="none"
          aria-label="Components"
          depth={-1}
          gap="sm"
          padding
          scroll
          scrollbarVisibility="always"
          style={{
            flex: "0 0 auto",
            height: "100%",
            maxWidth: `min(${maximumSidebarFraction * 100}%, ${maximumSidebarWidth}px)`,
            minWidth: 0,
            position: "sticky",
            top: 0,
            width: sidebarWidth ?? "fit-content",
          }}
        >
          <nav aria-label="All components">
            <List
              gap="2xs"
              size="sm"
              items={alphabetizedBuiltComponents.map((component) => ({
                id: component.id,
                label: component.name,
                kind: "link",
                href: `#${component.id}`,
                active: component.id === activeComponentId,
                "aria-current":
                  component.id === activeComponentId ? "page" : undefined,
                padding: true,
              }))}
            />
          </nav>
        </View>
        <ResizeRail
          className="gallery-sidebar-rail"
          role="separator"
          tabIndex={0}
          aria-hidden={false}
          aria-label="Resize component sidebar"
          aria-controls={sidebarId}
          aria-orientation="vertical"
          aria-valuemin={sidebarMinimum}
          aria-valuemax={sidebarLayout.maximum}
          aria-valuenow={visibleSidebarWidth}
          aria-valuetext={`${visibleSidebarWidth} pixels`}
          onKeyDown={(event) => {
            const widths: Record<string, number> = {
              ArrowLeft: visibleSidebarWidth - sidebarResizeStep,
              ArrowRight: visibleSidebarWidth + sidebarResizeStep,
              Home: sidebarMinimum,
              End: sidebarLayout.maximum,
            };
            const width = widths[event.key];
            if (width === undefined) return;
            event.preventDefault();
            setSidebarWidth(clampSidebarWidth(width));
          }}
          onPointerDown={(event) => {
            if (event.button !== 0 || sidebarDrag.current) return;
            event.currentTarget.setPointerCapture?.(event.pointerId);
            sidebarDrag.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startWidth: visibleSidebarWidth,
            };
          }}
          onPointerMove={(event) => {
            const drag = sidebarDrag.current;
            if (!drag || drag.pointerId !== event.pointerId) return;
            setSidebarWidth(
              clampSidebarWidth(drag.startWidth + event.clientX - drag.startX),
            );
          }}
          onPointerUp={endSidebarDrag}
          onPointerCancel={endSidebarDrag}
          onLostPointerCapture={endSidebarDrag}
        />
        <View
          data-dn-theme={theme.id}
          data-dn-color-mode={
            colorMode === "system" ? systemColorMode : colorMode
          }
          border="none"
          depth={0}
          aria-label="Component preview"
          padding
          scroll
          style={{ flex: "1 1 0", height: "100%", minWidth: 0 }}
        >
          {activeComponent ? (
            <article key={activeComponent.id} ref={setPreviewContainer}>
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
              {/* Portalled component previews inherit the appearance of this pane. */}
              <BaseDialog.Root modal={false}>
                <BaseDialog.Portal container={previewContainer} keepMounted>
                  <ComponentPreview id={activeComponent.id} />
                </BaseDialog.Portal>
              </BaseDialog.Root>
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
    </div>
  );
}
