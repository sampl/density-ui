export type DensityVariableVisibility = "public" | "internal";

export interface DensityVariable {
  readonly name: `--dn-${string}`;
  readonly category: string;
  readonly description: string;
  readonly owner: string;
  readonly visibility: DensityVariableVisibility;
}

export const densityVariables: readonly DensityVariable[];
export const densityVariableNames: readonly DensityVariable["name"][];
export const densityThemeVariables: readonly DensityVariable[];
export const densityThemeVariableNames: readonly DensityVariable["name"][];
