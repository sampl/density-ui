import * as React from "react";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type {
  DensityEmphasis,
  DensityLevel,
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
export type PreviewCardPopupLevel = DensityLevel;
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
  "density-emphasis"?: PreviewCardTriggerEmphasis;
  "density-presentation"?: PreviewCardTriggerPresentation;
  "density-size"?: PreviewCardTriggerSize;
  "density-level"?: PreviewCardPopupLevel;
  "density-popup-presentation"?: PreviewCardPopupPresentation;
  padding?: PreviewCardPadding;
};

export const PreviewCard = (props: PreviewCardProps) => {
  const {
    href,
    trigger,
    title,
    summary,
    children,
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    "density-level": level = "3",
    "density-popup-presentation": popupPresentation = "card",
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
            data-dn-level={level}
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
