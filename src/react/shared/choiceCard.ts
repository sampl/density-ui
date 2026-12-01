import type * as React from "react";
import type {
  DensityDepth,
  DensityGap,
  DensityOrientation,
  DensityPadding,
  DensitySize,
} from "../../core/index";
import "./choiceCard.css";
import "./choiceText.css";

// cspell:ignore labelledby describedby
export type ChoiceCardItem = Pick<
  React.HTMLAttributes<HTMLDivElement>,
  | "id"
  | "aria-label"
  | "aria-labelledby"
  | "aria-describedby"
  | "aria-description"
> & {
  value: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
} & (
    | { title: React.ReactNode; subtitle?: React.ReactNode; content?: never }
    | { content: React.ReactNode; title?: never; subtitle?: never }
  );

export type ChoiceCardsLayoutProps = {
  padding?: DensityPadding;
  depth?: DensityDepth;
  gap?: DensityGap;
  rows?: number;
  showIndicator?: boolean;
  size?: DensitySize;
  textOrientation?: DensityOrientation;
};

export function choiceCardsStyle<State>(
  count: number,
  rows: number,
  style?:
    React.CSSProperties | ((state: State) => React.CSSProperties | undefined),
): React.CSSProperties | ((state: State) => React.CSSProperties) {
  const validRows = Number.isInteger(rows) && rows > 0 ? rows : 1;
  const gridStyle = {
    gridTemplateColumns: `repeat(${Math.max(1, Math.ceil(count / validRows))}, minmax(0, 1fr))`,
  };
  return typeof style === "function"
    ? (state: State) => ({ ...gridStyle, ...style(state) })
    : { ...gridStyle, ...style };
}

export const choiceCardAttributes = {
  "data-dn-choice-card": "",
  "data-dn-border": "border",
  "data-dn-radius": "sm",
  "data-dn-shadow": "2xs",
} as const;
