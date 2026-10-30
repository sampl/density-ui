export interface DensityThemeReport {
  readonly undocumentedDeclarations: readonly string[];
  readonly missingDeclarations: readonly string[];
  readonly errors: readonly string[];
}

export function inspectDensityTheme(source: string): DensityThemeReport;
export function validateDensityTheme(source: string): DensityThemeReport;
