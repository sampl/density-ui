const IMPORT_SPECIFIER = /(?:from\s+|import\s*)['"]([^'"]+)['"]/g;
const AD_HOC_STYLE =
  /<style\b|styled\.|\.module\.css|className\s*=\s*['"][^'"]+/;

export function inspectSourcePolicy(files) {
  const violations = [];
  for (const file of files) {
    const imports = [...file.content.matchAll(IMPORT_SPECIFIER)].map(
      (match) => match[1],
    );
    if (imports.some((specifier) => !isAllowedImport(specifier)))
      violations.push({
        gate: "no_external_ui_library",
        file: file.path,
        message: "Imports a non-Density UI package",
      });
    if (AD_HOC_STYLE.test(file.path) || AD_HOC_STYLE.test(file.content))
      violations.push({
        gate: "no_ad_hoc_ui_css",
        file: file.path,
        message: "Introduces custom UI styling outside Density",
      });
    AD_HOC_STYLE.lastIndex = 0;
  }
  return violations;
}

function isAllowedImport(specifier) {
  return (
    specifier.startsWith(".") ||
    specifier === "react" ||
    specifier.startsWith("react/") ||
    specifier.startsWith("react-") ||
    specifier === "vite" ||
    specifier.startsWith("@vitejs/") ||
    specifier === "density-css" ||
    specifier.startsWith("density-base-ui")
  );
}
