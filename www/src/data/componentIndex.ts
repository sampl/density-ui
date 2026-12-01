import componentIndexJson from "./componentIndex.json" with { type: "json" };

export const EXTERNAL_COMPONENT_CATALOGS = [
  "shadcn",
  "baseUi",
  "radixPrimitives",
  "radixThemes",
  "mui",
  "antDesign",
] as const;

export type ExternalComponentCatalog =
  (typeof EXTERNAL_COMPONENT_CATALOGS)[number];

export type ExternalComponentDocs = Record<
  ExternalComponentCatalog,
  string | null
>;

export type ComponentIndexEntry = {
  aliases?: string[];
  id: string;
  name: string;
  category: string;
  status: "built" | "planned";
  densityDocsUrl: string | null;
  external: ExternalComponentDocs;
};

function isExternalComponentDocs(
  value: unknown,
): value is ExternalComponentDocs {
  if (!value || typeof value !== "object") {
    return false;
  }

  const externalDocs = value as Record<string, unknown>;
  return (
    Object.keys(externalDocs).sort().join(",") ===
      [...EXTERNAL_COMPONENT_CATALOGS].sort().join(",") &&
    EXTERNAL_COMPONENT_CATALOGS.every((catalog) => {
      const url = Reflect.get(value, catalog);
      return url === null || typeof url === "string";
    })
  );
}

function isComponentIndexEntry(value: unknown): value is ComponentIndexEntry {
  if (!value || typeof value !== "object") {
    return false;
  }

  const entry = value as Record<string, unknown>;

  return (
    (entry.aliases === undefined ||
      (Array.isArray(entry.aliases) &&
        entry.aliases.every((alias) => typeof alias === "string"))) &&
    typeof entry.id === "string" &&
    typeof entry.name === "string" &&
    typeof entry.category === "string" &&
    (entry.status === "built" || entry.status === "planned") &&
    (entry.densityDocsUrl === null ||
      typeof entry.densityDocsUrl === "string") &&
    isExternalComponentDocs(entry.external)
  );
}

function validateComponentIndex(value: unknown): ComponentIndexEntry[] {
  if (!Array.isArray(value) || !value.every(isComponentIndexEntry)) {
    throw new Error(
      "Component index must be an array of valid component entries.",
    );
  }

  const componentIds = new Set<string>();
  const densityDocsUrls = new Set<string>();

  for (const entry of value) {
    if (componentIds.has(entry.id)) {
      throw new Error(`Component index contains duplicate id: ${entry.id}.`);
    }

    componentIds.add(entry.id);

    if (entry.status === "built" && !entry.densityDocsUrl) {
      throw new Error(
        `Built component ${entry.id} must have a Density docs URL.`,
      );
    }

    if (entry.status === "planned" && entry.densityDocsUrl) {
      throw new Error(
        `Planned component ${entry.id} cannot have a Density docs URL.`,
      );
    }

    if (entry.densityDocsUrl) {
      if (densityDocsUrls.has(entry.densityDocsUrl)) {
        throw new Error(
          `Component index contains duplicate Density docs URL: ${entry.densityDocsUrl}.`,
        );
      }

      densityDocsUrls.add(entry.densityDocsUrl);
    }
  }

  return value;
}

export const componentIndex = validateComponentIndex(componentIndexJson);

export function sortComponentIndexEntriesByName<
  T extends Pick<ComponentIndexEntry, "name">,
>(entries: readonly T[]): T[] {
  return [...entries].sort((first, second) =>
    first.name.localeCompare(second.name),
  );
}

export function getBuiltComponentDocsUrls() {
  return componentIndex.flatMap((entry) =>
    entry.status === "built" && entry.densityDocsUrl
      ? [entry.densityDocsUrl]
      : [],
  );
}

export function getBuiltComponentNames() {
  return sortComponentIndexEntriesByName(
    componentIndex.filter((entry) => entry.status === "built"),
  ).map((entry) => entry.name);
}

export function getBuiltComponentLinks() {
  return sortComponentIndexEntriesByName(
    componentIndex.filter((entry) => entry.status === "built"),
  ).flatMap((entry) =>
    entry.densityDocsUrl
      ? [{ label: entry.name, href: entry.densityDocsUrl }]
      : [],
  );
}
