import * as React from "react";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type {
  DensityEmphasis,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { SectionTitle } from "./SectionTitle";

export type PreviewCardTriggerEmphasis = DensityEmphasis;
export type PreviewCardTriggerPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type PreviewCardTriggerSize = DensitySize;
export type PreviewCardPopupPresentation = Extract<DensityPresentation, "card">;
export type PreviewCardPadding = DensityPadding;

export type PreviewCardProps = React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Root
> & {
  trigger: React.ReactElement;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  popupPresentation?: PreviewCardPopupPresentation;
  padding?: PreviewCardPadding;
};

export const PreviewCard = (props: PreviewCardProps) => {
  const {
    trigger,
    title,
    subtitle,
    children,
    popupPresentation: popupPresentation = "card",
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BasePreviewCard.Root {...rootProps}>
      <BasePreviewCard.Trigger render={trigger} />
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner>
          <BasePreviewCard.Popup
            data-dn-presentation={popupPresentation}
            data-dn-padding={padding}
            style={{ padding: "var(--dn-size-control-pad)" }}
          >
            <BasePreviewCard.Arrow />
            <SectionTitle title={title} subtitle={subtitle} />
            {children}
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
};

PreviewCard.displayName = "PreviewCard";
