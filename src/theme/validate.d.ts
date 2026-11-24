export interface DensityThemeLocation {
  readonly file?: string;
  readonly line: number;
  readonly column: number;
}
export interface DensityThemeFinding {
  readonly code: string;
  readonly severity: "error" | "warning";
  readonly message: string;
  readonly theme?: string;
  readonly variables: readonly string[];
  readonly location?: DensityThemeLocation;
  readonly relatedLocations?: readonly DensityThemeLocation[];
  readonly relationship?: string;
  readonly ratio?: number;
  readonly minimum?: number;
}
export interface DensityThemeValidationOptions {
  readonly from?: string;
  readonly theme?: string;
}
export interface DensityThemeValidationReport {
  readonly valid: boolean;
  readonly findings: readonly DensityThemeFinding[];
  readonly themes: readonly {
    readonly id: string;
  }[];
}
export function validateTheme(
  source: string,
  options?: DensityThemeValidationOptions,
): DensityThemeValidationReport;
