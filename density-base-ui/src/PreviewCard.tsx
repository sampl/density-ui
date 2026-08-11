import * as React from "react";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type {
  DensityEmphasis,
  DensityDepth,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type PreviewCardTriggerEmphasis = DensityEmphasis;
export type PreviewCardTriggerPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type PreviewCardTriggerSize = DensitySize;
export type PreviewCardPopupDepth = DensityDepth;
export type PreviewCardPopupPresentation = Extract<DensityPresentation, "card">;
export type PreviewCardPadding = DensityPadding;

export type PreviewCardProps = React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Root
> & {
  href?: string;
  trigger?: React.ReactNode;
  title?: React.ReactNode;
  summary?: React.ReactNode;
  children?: React.ReactNode;
  emphasis?: PreviewCardTriggerEmphasis;
  presentation?: PreviewCardTriggerPresentation;
  size?: PreviewCardTriggerSize;
  depth?: PreviewCardPopupDepth;
  popupPresentation?: PreviewCardPopupPresentation;
  padding?: PreviewCardPadding;
};

export const PreviewCard = (props: PreviewCardProps) => {
  const {
    href,
    trigger,
    title,
    summary,
    children,
    emphasis: emphasis = "ghost",
    presentation: presentation = "button",
    size: size = "md",
    depth = "1",
    popupPresentation: popupPresentation = "card",
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BasePreviewCard.Root {...rootProps}>
      <BasePreviewCard.Trigger
        href={href}
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
      >
        {trigger ?? title ?? href}
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner>
          <BasePreviewCard.Popup
            data-dn-depth={depth}
            data-dn-presentation={popupPresentation}
            data-dn-padding={padding}
            style={{ padding: "var(--dn-size-control-pad)" }}
          >
            <BasePreviewCard.Arrow />
            {title != null ? <strong>{title}</strong> : null}
            {summary != null ? <p>{summary}</p> : null}
            {children}
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
};

PreviewCard.displayName = "PreviewCard";
