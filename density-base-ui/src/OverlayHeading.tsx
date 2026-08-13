import * as React from "react";
import "./OverlayHeading.css";

type OverlayHeadingProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  Title: React.ElementType;
  Description: React.ElementType;
};

/**
 * Shared private heading anatomy for the overlay wrappers. The wrappers keep
 * their own Base UI title and description primitives for accessible naming.
 */
export const OverlayHeading = (props: OverlayHeadingProps) => {
  const { title, description, Title, Description } = props;

  if (title == null && description == null) {
    return null;
  }

  return (
    <div className="dn-base-ui-overlay-heading" data-dn-padding="md">
      {title != null ? (
        <Title className="dn-base-ui-overlay-heading-title">{title}</Title>
      ) : null}
      {description != null ? (
        <Description className="dn-base-ui-overlay-heading-description">
          {description}
        </Description>
      ) : null}
    </div>
  );
};
