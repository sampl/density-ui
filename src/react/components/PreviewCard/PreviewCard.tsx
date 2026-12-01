import * as React from "react";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type {
  DensityDepth,
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import "./PreviewCard.css";
import "../../shared/overlayMotion.css";
import { Close } from "../Close/Close";
import { Heading } from "../Heading/Heading";

export type PreviewCardTriggerEmphasis = DensityEmphasis;
export type PreviewCardTriggerSize = DensitySize;
export type PreviewCardPadding = DensityPadding;

export type PreviewCardProps = React.ComponentPropsWithoutRef<
  typeof BasePreviewCard.Root
> & {
  trigger: React.ReactElement;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  dismissable?: boolean;
  onDismiss?: () => void;
  padding?: PreviewCardPadding;
  depth?: DensityDepth;
};

export const PreviewCard = (props: PreviewCardProps) => {
  const {
    trigger,
    title,
    subtitle,
    children,
    dismissable = false,
    onDismiss,
    padding = "md",
    depth,
    ...rootProps
  } = props;

  return (
    <BasePreviewCard.Root {...rootProps}>
      <BasePreviewCard.Trigger render={trigger} />
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner>
          <BasePreviewCard.Popup
            className="dn-base-ui-preview-card-popup dn-overlay-motion dn-overlay-motion-anchored"
            data-dn-depth={depth}
            data-dn-padding={padding}
            data-dn-radius="sm"
            data-dn-shadow="md"
          >
            <BasePreviewCard.Arrow className="dn-base-ui-preview-card-arrow" />
            {dismissable ? (
              <Close
                className="dn-base-ui-preview-card-dismiss"
                appearance="ghost"
                emphasis="primary"
                onClick={onDismiss}
              />
            ) : null}
            <Heading
              className="dn-base-ui-preview-card-heading"
              title={title}
              subtitle={subtitle}
            />
            {children}
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
};

PreviewCard.displayName = "PreviewCard";
