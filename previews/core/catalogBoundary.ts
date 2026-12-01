import path from "node:path";
import type { Plugin } from "vite";

interface ModuleImports {
  importedIds: readonly string[];
  dynamicallyImportedIds: readonly string[];
}

export function assertNativeCatalogBoundary(
  moduleIds: Iterable<string>,
  getImports: (id: string) => ModuleImports | null,
  appRoot: string,
): void {
  const normalize = (id: string) => id.replaceAll("\\", "/");
  const entry = [...moduleIds].find((id) =>
    normalize(id).endsWith("/src/catalog/catalog.ts"),
  );
  if (!entry)
    throw new Error("The native Core catalog is missing from the build.");
  const sourceRoot = normalize(path.resolve(appRoot, "../../src"));
  const visited = new Set<string>();
  const visit = (id: string) => {
    if (visited.has(id)) return;
    visited.add(id);
    const normalized = normalize(id);
    // Inspect external IDs too; externalization must not bypass this boundary.
    if (
      /(?:^|\/)(?:react(?:-dom)?|@base-ui)(?:\/|$)/.test(normalized) ||
      /^density-ui\/(?:react(?:\/|$)|theme(?:\/|$)|react\.css(?:\?|$))/.test(
        normalized,
      ) ||
      /\/react\.css(?:\?|$)|\/(?:previews\/(?:components|theme)|examples|www|evals)\//.test(
        normalized,
      ) ||
      normalized.startsWith(`${sourceRoot}/`)
    ) {
      throw new Error(
        `Native Core catalog imports a non-Core dependency: ${id}`,
      );
    }
    const info = getImports(id);
    for (const imported of [
      ...(info?.importedIds ?? []),
      ...(info?.dynamicallyImportedIds ?? []),
    ])
      visit(imported);
  };
  visit(entry);
}

// Chrome may use React; only the native catalog's dependency graph is restricted.
export function nativeCatalogBoundary(): Plugin {
  let appRoot = "";
  return {
    name: "native-core-catalog-boundary",
    configResolved(config) {
      appRoot = config.root;
    },
    generateBundle() {
      try {
        assertNativeCatalogBoundary(
          this.getModuleIds(),
          (id) => this.getModuleInfo(id),
          appRoot,
        );
      } catch (error) {
        this.error(error instanceof Error ? error : String(error));
      }
    },
  };
}
