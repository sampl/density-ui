import {
  Badge,
  Breadcrumb,
  Button,
  Input,
  Separator,
  Tabs,
  Text,
  Tree,
  View,
  type TreeItem,
} from "density-ui/react";
import {
  Ban,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleHelp,
  Ellipsis,
  Filter,
  Moon,
  MousePointer2,
  PanelRight,
  Pipette,
  Plus,
  Search,
  Settings,
} from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import {
  type BoxDimensions,
  type InspectedElement,
  documentElements,
  elementsById,
  filterDocumentElements,
  getElementPath,
  initialElement,
  initialExpandedIds,
} from "./domFixture";
import "../example-app-root.css";
import "./browser-devtools.css";

const toolTabs = [
  "Elements",
  "Sources",
  "Debugger",
  "Network",
  "Performance",
  "Memory",
  "Application",
  "Storage",
  "Accessibility",
  "Security",
  "Lighthouse",
].map((label) => ({
  id: label.toLowerCase(),
  label,
}));

const consoleMessages = [
  {
    level: "info",
    time: "10:42:18.013",
    message: "Catalog initialized · 3 products loaded",
    source: "catalog.js:24",
  },
  {
    level: "info",
    time: "10:42:18.076",
    message: "GET /api/products 200 (63 ms)",
    source: "api.js:18",
  },
  {
    level: "warning",
    time: "10:42:18.122",
    message: "Product image is missing explicit width and height attributes.",
    source: "catalog.js:89",
  },
  {
    level: "info",
    time: "10:42:18.139",
    message: "Render complete in 126 ms",
    source: "catalog.js:37",
  },
] as const;

function renderMarkup(markup: string) {
  const segments = markup.split(/(<[^>]+>)/);
  return segments.flatMap<ReactNode>((segment, segmentIndex) => {
    if (!segment.startsWith("<")) return segment;

    return segment
      .split(/(<\/?[A-Za-z][\w-]*|[A-Za-z][\w-]*(?==)|"[^"]*"|\/?>)/)
      .filter(Boolean)
      .map((token, index) => {
        const className = token.startsWith('"')
          ? "browser-devtools-code-string"
          : token.startsWith("<") || token.endsWith(">")
            ? "browser-devtools-code-tag"
            : /^[A-Za-z][\w-]*$/.test(token)
              ? "browser-devtools-code-attribute"
              : undefined;
        return (
          <span key={`${segmentIndex}-${index}`} className={className}>
            {token}
          </span>
        );
      });
  });
}

function toTreeItems(nodes: InspectedElement[]): TreeItem[] {
  return nodes.map((node) => ({
    id: node.id,
    label: (
      <Text fontFamily="mono" wrap={false}>
        {renderMarkup(node.markup)}
      </Text>
    ),
    children: node.children && toTreeItems(node.children),
  }));
}

const treeItems = toTreeItems(documentElements);

type StyleRule = Pick<InspectedElement, "selector" | "source" | "declarations">;

const universalRule: StyleRule = {
  selector: "*, *::before, *::after",
  source: "base.css:4",
  declarations: [["box-sizing", "border-box"]],
};

function matchingDeclarations(rule: StyleRule, query: string) {
  const normalizedQuery = query.trim().toLowerCase();
  if (rule.selector.toLowerCase().includes(normalizedQuery))
    return rule.declarations;

  return rule.declarations.filter(([property, value]) =>
    `${property}: ${value}`.toLowerCase().includes(normalizedQuery),
  );
}

function ToolButton({
  label,
  children,
  emphasis = "tertiary",
}: {
  label: string;
  children: ReactNode;
  emphasis?: "secondary" | "tertiary";
}) {
  return (
    <Button
      size="sm"
      square
      appearance="ghost"
      emphasis={emphasis}
      aria-label={label}
    >
      {children}
    </Button>
  );
}

function FilterToolbar({
  label,
  value,
  onValueChange,
  optionsLabel,
  actions,
  depth = 0,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  optionsLabel: string;
  actions?: ReactNode;
  depth?: -1 | 0;
}) {
  return (
    <View
      layout="grid"
      columns={["fill", "auto"]}
      align="center"
      border="block-end"
      padding="none"
      gap="sm"
      depth={depth}
    >
      <Input
        aria-label={label}
        placeholder="Filter"
        size="xs"
        appearance="ghost"
        emphasis="tertiary"
        value={value}
        onValueChange={onValueChange}
        childrenStart={<Search size={12} aria-hidden="true" />}
      />
      <View orientation="horizontal" align="center" gap="none" width="auto">
        {actions}
        <ToolButton label={optionsLabel}>
          <Ellipsis size={14} />
        </ToolButton>
      </View>
    </View>
  );
}

function DOMBreadcrumb({ selected }: { selected: InspectedElement }) {
  const path = getElementPath(selected.id);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroll = scrollRef.current;
    if (scroll) scroll.scrollLeft = scroll.scrollWidth;
  }, [selected.id]);

  return (
    <View
      ref={scrollRef}
      depth={-1}
      border="block-start"
      padding="sm"
      overflowX="auto"
      overflowY="hidden"
      gap="none"
    >
      <Breadcrumb
        aria-label="DOM breadcrumb"
        size="xs"
        items={path.map((node) => {
          const isNamedSelector =
            node.selector.startsWith(".") || node.selector.startsWith("#");
          const label = isNamedSelector
            ? node.selector
            : (node.markup.match(/^<([A-Za-z][\w-]*)/)?.[1] ?? node.selector);
          const isSelected = node.id === selected.id;
          return {
            content: (
              <Text
                fontFamily="mono"
                wrap={false}
                emphasis="tertiary"
                title={isSelected}
                aria-current={isSelected ? "location" : undefined}
              >
                {label}
              </Text>
            ),
          };
        })}
      />
    </View>
  );
}

function BoxLayer({
  label,
  value,
  children,
}: {
  label: "margin" | "border" | "padding";
  value: number;
  children: ReactNode;
}) {
  return (
    <View
      className={`browser-devtools-box-${label}`}
      border
      gap="none"
      padding="sm"
      size="2xs"
    >
      <View layout="grid" columns={3} align="center" gap="none">
        <Text emphasis="secondary">{label}</Text>
        <View align="center">
          <Text fontFamily="mono" emphasis="tertiary">
            {value}
          </Text>
        </View>
      </View>
      <View
        layout="grid"
        columns={["auto", "fill", "auto"]}
        align="center"
        gap="xs"
      >
        <Text fontFamily="mono" emphasis="tertiary">
          {value}
        </Text>
        {children}
        <Text fontFamily="mono" emphasis="tertiary">
          {value}
        </Text>
      </View>
      <View align="center">
        <Text fontFamily="mono" emphasis="tertiary">
          {value}
        </Text>
      </View>
    </View>
  );
}

function BoxModel({ box }: { box: BoxDimensions }) {
  const [inspectorTab, setInspectorTab] = useState("layout");

  return (
    <View
      role="region"
      aria-label="Box model"
      gap="xs"
      padding="sm"
      border="block-start"
    >
      <Tabs
        aria-label="Inspector tabs"
        listProps={{ "aria-label": "Inspector tabs" }}
        value={inspectorTab}
        onValueChange={setInspectorTab}
        size="sm"
        tabStyle="button"
        orientation="horizontal"
        scrollable
        items={[
          { id: "computed", label: "Computed" },
          { id: "layout", label: "Layout" },
          { id: "compatibility", label: "Compatibility" },
          { id: "fonts", label: "Fonts" },
          { id: "animations", label: "Animations" },
          { id: "changes", label: "Changes" },
        ]}
      />
      <View align="center" gap="none">
        <View padding="md" className="browser-devtools-box-model">
          <BoxLayer label="margin" value={box.margin ?? 0}>
            <BoxLayer label="border" value={box.border ?? 0}>
              <BoxLayer label="padding" value={box.padding ?? 0}>
                <View depth={2} border padding="sm" align="center">
                  <Text fontFamily="mono" wrap={false} emphasis="secondary">
                    {box.width} × {box.height}
                  </Text>
                </View>
              </BoxLayer>
            </BoxLayer>
          </BoxLayer>
        </View>
      </View>
    </View>
  );
}

function StylesInspector({
  selected,
  id,
}: {
  selected: InspectedElement;
  id: string;
}) {
  const [filter, setFilter] = useState("");
  const declarations = matchingDeclarations(selected, filter);
  const universalDeclarations = matchingDeclarations(universalRule, filter);

  return (
    <View
      id={id}
      role="region"
      aria-label="Styles inspector"
      layout="grid"
      columns={1}
      rows={["auto", "fill"]}
      gap="none"
      overflow="hidden"
    >
      <FilterToolbar
        label="Filter styles"
        value={filter}
        onValueChange={setFilter}
        optionsLabel="Inspector options"
        actions={
          <>
            <ToolButton label="Toggle dark mode">
              <Moon size={14} />
            </ToolButton>
            <ToolButton label="Add style rule">
              <Plus size={14} />
            </ToolButton>
            <Button
              size="sm"
              appearance="ghost"
              emphasis="tertiary"
              aria-label="Toggle hover state"
            >
              :hov
            </Button>
          </>
        }
      />
      <View overflowY="auto" overflowX="hidden" gap="none">
        {declarations.length > 0 && (
          <View gap="2xs" padding="sm" border="block-end">
            <View
              orientation="horizontal"
              align="center"
              justify="between"
              gap="xs"
            >
              <Text fontFamily="mono" title size="sm">
                {selected.selector}
              </Text>
              <Text fontFamily="mono" size="xs" emphasis="tertiary">
                {selected.source}
              </Text>
            </View>
            <Text fontFamily="mono" emphasis="tertiary" size="sm">
              {"{"}
            </Text>
            <View padding="lg" gap="2xs" size="md">
              {declarations.map(([property, value]) => (
                <View
                  key={property}
                  orientation="horizontal"
                  align="center"
                  gap="xs"
                  size="2xs"
                >
                  <Text fontFamily="mono" emphasis="secondary">
                    {property}:
                  </Text>
                  <Text fontFamily="mono">{value};</Text>
                </View>
              ))}
            </View>
            <Text fontFamily="mono" emphasis="tertiary" size="sm">
              {"}"}
            </Text>
          </View>
        )}
        {universalDeclarations.length > 0 && (
          <View gap="xs" padding="sm" size="xs">
            <View
              orientation="horizontal"
              align="center"
              justify="between"
              gap="xs"
            >
              <Text title>{universalRule.selector}</Text>
              <Text emphasis="tertiary">{universalRule.source}</Text>
            </View>
            {universalDeclarations.map(([property, value]) => (
              <Text key={property} fontFamily="mono" emphasis="secondary">
                {property}: {value};
              </Text>
            ))}
          </View>
        )}
        {declarations.length === 0 && universalDeclarations.length === 0 && (
          <View padding="sm">
            <Text role="status" emphasis="tertiary" size="xs">
              No matching styles
            </Text>
          </View>
        )}
        <BoxModel box={selected.box} />
      </View>
    </View>
  );
}

function ConsoleDrawer({
  id,
  expanded,
  onToggleExpanded,
}: {
  id: string;
  expanded: boolean;
  onToggleExpanded: () => void;
}) {
  const [expression, setExpression] = useState("");
  const [drawerTab, setDrawerTab] = useState("console");

  return (
    <View
      id={id}
      role="region"
      aria-label="Console drawer"
      layout="grid"
      rows={expanded ? ["auto", "fill", "auto"] : ["auto"]}
      depth={-1}
      gap="none"
      overflow="hidden"
    >
      <View
        layout="grid"
        columns={["fill", "auto"]}
        align="center"
        depth={0}
        border="block-end"
        padding="sm"
        gap="xl"
        size="sm"
      >
        <Tabs
          aria-label="Console drawer tabs"
          listProps={{ "aria-label": "Console drawer tabs" }}
          value={drawerTab}
          onValueChange={setDrawerTab}
          size="xs"
          tabStyle="button"
          items={[
            {
              id: "console",
              label: "Console",
              childrenEnd: (
                <Badge aria-label="1 warning" size="2xs">
                  1
                </Badge>
              ),
            },
            { id: "agent", label: "Agent" },
          ]}
        />
        <View orientation="horizontal" width="auto" align="center" gap="xs">
          <ToolButton label="Filter console">
            <Filter size={14} aria-hidden="true" />
          </ToolButton>
          <Button size="xs" appearance="ghost" emphasis="tertiary">
            All levels
          </Button>
          <ToolButton label="Clear console">
            <Ban size={14} aria-hidden="true" />
          </ToolButton>
          <Button
            appearance="ghost"
            emphasis="tertiary"
            size="sm"
            square
            aria-label={
              expanded ? "Collapse console drawer" : "Expand console drawer"
            }
            aria-expanded={expanded}
            onClick={onToggleExpanded}
          >
            {expanded ? (
              <ChevronDown size={14} aria-hidden="true" />
            ) : (
              <ChevronUp size={14} aria-hidden="true" />
            )}
          </Button>
        </View>
      </View>
      {expanded && (
        <>
          <View scroll="vertical" gap="none">
            {consoleMessages.map(({ level, time, message, source }) => (
              <View
                key={time}
                layout="grid"
                columns={["auto", "auto", "fill", "auto"]}
                align="center"
                padding="sm"
                border="block-end"
                gap="sm"
                size="2xs"
              >
                <Text fontFamily="mono" emphasis="tertiary">
                  {time}
                </Text>
                <Badge color={level === "warning" ? "warning" : undefined}>
                  {level === "warning" ? "Warn" : "Info"}
                </Badge>
                <Text fontFamily="mono">{message}</Text>
                <Text fontFamily="mono" emphasis="tertiary" wrap={false}>
                  {source}
                </Text>
              </View>
            ))}
          </View>
          <View
            orientation="horizontal"
            align="center"
            border="block-start"
            padding="sm"
            gap="xs"
            size="sm"
          >
            <Input
              aria-label="Console expression"
              appearance="ghost"
              value={expression}
              onValueChange={setExpression}
              placeholder="document.querySelector('.product-card')"
              childrenStart={<ChevronRight size={14} aria-hidden="true" />}
            />
          </View>
        </>
      )}
    </View>
  );
}

export function BrowserDevtoolsExample() {
  const stylesId = useId();
  const consoleId = useId();
  const [selectedId, setSelectedId] = useState(initialElement.id);
  const [expandedIds, setExpandedIds] = useState(initialExpandedIds);
  const [domFilter, setDomFilter] = useState("");
  const filteredTree = useMemo(() => {
    if (!domFilter.trim()) return undefined;
    const { nodes, expandedIds } = filterDocumentElements(domFilter);
    return { items: toTreeItems(nodes), expandedIds };
  }, [domFilter]);
  const displayedTree = filteredTree?.items ?? treeItems;
  const [toolTab, setToolTab] = useState("elements");
  const [consoleExpanded, setConsoleExpanded] = useState(true);
  const [paneSizes, setPaneSize] = useExamplePaneSizes("browser-devtools");
  const selected = elementsById.get(selectedId) ?? initialElement;

  return (
    <View
      aria-label="Browser developer tools example"
      className="example-app-root"
      depth={0}
      padding="none"
      height="full"
      layout="grid"
      rows={["auto", "fill"]}
      gap="none"
      overflow="hidden"
      size="sm"
    >
      <View
        layout="grid"
        columns={["auto", "auto", "fill", "auto"]}
        align="center"
        gap="none"
        border="block-end"
        padding="sm"
        depth={0}
      >
        <ToolButton label="Select element" emphasis="secondary">
          <MousePointer2 size={15} aria-hidden="true" />
        </ToolButton>
        <Separator orientation="vertical" gap="xs" />
        <Tabs
          aria-label="Developer tools"
          listProps={{ "aria-label": "Developer tools" }}
          items={toolTabs}
          value={toolTab}
          onValueChange={setToolTab}
          tabStyle="underline"
          size="sm"
          orientation="horizontal"
          scrollable
        />
        <View
          role="group"
          aria-label="Developer tool actions"
          orientation="horizontal"
          align="center"
          width="auto"
          gap="none"
        >
          <ToolButton label="Help" emphasis="secondary">
            <CircleHelp size={14} />
          </ToolButton>
          <ToolButton label="Dock position" emphasis="secondary">
            <PanelRight size={14} />
          </ToolButton>
          <ToolButton label="Eyedropper" emphasis="secondary">
            <Pipette size={14} />
          </ToolButton>
          <ToolButton label="Developer tools settings" emphasis="secondary">
            <Settings size={14} />
          </ToolButton>
        </View>
      </View>
      <View
        layout="grid"
        rows={consoleExpanded ? undefined : ["fill", "auto"]}
        gap="none"
        overflow="auto"
        // eslint-disable-next-line examples/no-raw-styles -- Apply the default and saved console drawer heights within the available workspace.
        style={
          consoleExpanded
            ? {
                gridTemplateRows: `minmax(12rem, 1fr) 1px clamp(9rem, ${paneSizes.console === undefined ? "max(14rem, 28%)" : `${paneSizes.console}px`}, calc(100% - 12rem - 1px))`,
              }
            : undefined
        }
      >
        <View
          layout="grid"
          gap="none"
          overflow="auto"
          // eslint-disable-next-line examples/no-raw-styles -- Apply the default and saved inspector width while keeping the DOM tree readable.
          style={{
            gridTemplateColumns: `minmax(20rem, 1fr) 1px clamp(18rem, ${paneSizes.styles === undefined ? "34%" : `${paneSizes.styles}px`}, calc(100% - 20rem - 1px))`,
          }}
        >
          <View
            role="region"
            aria-label="Elements"
            layout="grid"
            rows={["auto", "fill", "auto"]}
            gap="none"
            depth={-1}
            overflow="hidden"
          >
            <FilterToolbar
              label="Filter DOM"
              value={domFilter}
              onValueChange={setDomFilter}
              optionsLabel="DOM tree options"
              depth={-1}
            />
            <View scroll="both" padding="sm" gap="none">
              {!filteredTree && (
                <Text fontFamily="mono" size="xs" emphasis="tertiary">
                  {"<!DOCTYPE html>"}
                </Text>
              )}
              {displayedTree.length > 0 ? (
                <Tree
                  aria-label="DOM tree"
                  items={displayedTree}
                  selectedId={selected.id}
                  onSelectedIdChange={(id) => {
                    if (id) setSelectedId(id);
                  }}
                  expandedIds={filteredTree?.expandedIds ?? expandedIds}
                  onExpandedIdsChange={
                    filteredTree ? undefined : setExpandedIds
                  }
                  showChildHairline
                  size="sm"
                  padding="sm"
                />
              ) : (
                <Text role="status" emphasis="tertiary" size="xs">
                  No matching elements
                </Text>
              )}
            </View>
            <DOMBreadcrumb selected={selected} />
          </View>
          <ExampleResizeRail
            label="Resize styles inspector"
            controls={stylesId}
            orientation="vertical"
            controlledSide="after"
            minRem={18}
            otherMinRem={20}
            onResize={(width) => setPaneSize("styles", width)}
          />
          <StylesInspector selected={selected} id={stylesId} />
        </View>
        {consoleExpanded && (
          <ExampleResizeRail
            label="Resize console drawer"
            controls={consoleId}
            orientation="horizontal"
            controlledSide="after"
            minRem={9}
            otherMinRem={12}
            onResize={(height) => setPaneSize("console", height)}
          />
        )}
        <ConsoleDrawer
          id={consoleId}
          expanded={consoleExpanded}
          onToggleExpanded={() => setConsoleExpanded((expanded) => !expanded)}
        />
      </View>
    </View>
  );
}
