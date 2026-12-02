import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Badge, Text, Tree, type TreeItem } from "density-ui/react";
import {
  densityGeneratedThemeVariables,
  densityThemeVariables,
} from "density-ui/theme";

export const themeColors = [
  ...densityThemeVariables.filter(({ valueType }) => valueType === "color"),
  ...densityGeneratedThemeVariables,
];

const pathId = (path: readonly string[]) => path.join("/");
const categoryLabel = (segment: string) =>
  segment === "os-specific"
    ? "OS-specific"
    : (segment.charAt(0).toUpperCase() + segment.slice(1)).replaceAll("-", " ");
const displaySource = (name: string) => name.replace("--dn-color-", "");

function groupColors(
  colors: typeof themeColors,
  renderLeaf: (color: (typeof themeColors)[number]) => TreeItem,
) {
  const roots: TreeItem[] = [];
  const branches = new Map<string, TreeItem[]>();
  for (const color of colors) {
    let siblings = roots;
    for (let index = 0; index < color.categoryPath.length; index++) {
      const id = pathId(color.categoryPath.slice(0, index + 1));
      let children = branches.get(id);
      if (!children) {
        children = [];
        const branch = {
          id,
          label: categoryLabel(color.categoryPath[index]),
          children,
        };
        if (id === "general") roots.unshift(branch);
        else siblings.push(branch);
        branches.set(id, children);
      }
      siblings = children;
    }
    siblings.push(renderLeaf(color));
  }
  return { roots, branchIds: [...branches.keys()] };
}

export function ThemeColorTree({
  query,
  values,
  omittedOverrides,
  onQueryChange,
}: {
  query: string;
  values: Readonly<Record<string, string>>;
  omittedOverrides?: readonly string[];
  onQueryChange: (query: string) => void;
}) {
  const [openCategories, setOpenCategories] = useState(["general", "color"]);
  const [searchExpansion, setSearchExpansion] = useState<{
    query: string;
    ids: string[];
  }>();
  const tree = useRef<HTMLDivElement>(null);
  const filter = query.trim().toLowerCase();
  const visibleColors = useMemo(
    () =>
      themeColors.filter((color) =>
        `${color.name} ${color.category} ${color.categoryPath.map(categoryLabel).join(" ")} ${color.description}`
          .toLowerCase()
          .includes(filter),
      ),
    [filter],
  );

  useLayoutEffect(() => {
    setSearchExpansion(undefined);
  }, [filter]);

  const { roots, branchIds } = useMemo(
    () =>
      groupColors(visibleColors, (color) => {
        const generated = "generatedFrom" in color;
        const source = generated ? color.generatedFrom : color.fallbackTo;
        const usesFallback = omittedOverrides?.includes(color.name);
        const stripeUsesFallback =
          color.name.startsWith("--dn-color-depth-stripe-") &&
          !values[color.name];
        const value =
          values[color.name] ||
          (stripeUsesFallback && source ? values[source] : undefined);
        const isDefault = !generated && (usesFallback || stripeUsesFallback);
        const isOverride =
          !generated && !!source && !!omittedOverrides && !isDefault;
        const relation = generated
          ? "Generated from"
          : !omittedOverrides
            ? "Override status unknown · defaults to"
            : "Defaults to";

        return {
          id: color.name,
          chevronPosition: "none",
          label: (
            <span
              className="theme-color-row"
              data-color-token={color.name}
              title={color.description}
            >
              <span className="theme-color-swatch" aria-hidden="true">
                <span
                  className="theme-color-swatch-fill"
                  style={{ backgroundColor: value }}
                />
              </span>
              <span className="theme-color-details">
                <code>{color.name}</code>
                {!isDefault && (
                  <span className="theme-color-value">
                    {value || "Unresolved"}
                    {isOverride && (
                      <Badge size="2xs" emphasis="secondary">
                        override
                      </Badge>
                    )}
                  </span>
                )}
                {source && !isOverride && (
                  <span className="theme-color-relationship">
                    {relation}{" "}
                    <a
                      href={`#${source}`}
                      onClick={(event) => {
                        event.preventDefault();
                        setSearchExpansion(undefined);
                        onQueryChange(source);
                        // Tree commits its updated collection after the filter changes.
                        requestAnimationFrame(() => {
                          const token = tree.current?.querySelector(
                            `[data-color-token="${source}"]`,
                          );
                          token?.closest<HTMLElement>('[role="row"]')?.focus();
                        });
                      }}
                    >
                      {displaySource(source)}
                    </a>
                  </span>
                )}
              </span>
            </span>
          ),
        };
      }),
    [visibleColors, values, omittedOverrides, onQueryChange],
  );
  const expandedIds = filter
    ? searchExpansion?.query === filter
      ? searchExpansion.ids
      : branchIds
    : openCategories;

  if (!visibleColors.length)
    return <Text emphasis="secondary">No matching colors.</Text>;

  return (
    <Tree
      ref={tree}
      aria-label="Theme color inventory"
      items={roots}
      expandedIds={expandedIds}
      padding="sm"
      showChildHairline
      onExpandedIdsChange={(ids) => {
        // Preserve the browsing state while searching.
        if (filter) setSearchExpansion({ query: filter, ids });
        else setOpenCategories(ids);
      }}
    />
  );
}
