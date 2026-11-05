import type {
  DensityEmphasis,
  DensityHoverVisibility,
  DensitySize,
} from "../../../core/index";
import * as React from "react";
import { useAnimatedTextContent } from "./useAnimatedTextContent";
import "./Text.css";

export type TextEmphasis = Extract<
  DensityEmphasis,
  "primary" | "secondary" | "ghost-secondary" | "ghost-tertiary"
>;
export type TextHoverVisibility = DensityHoverVisibility;

export type TextProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  animationKey?: React.Key;
  animate?: boolean;
  as?: React.ElementType;
  emphasis?: TextEmphasis;
  size?: DensitySize;
  title?: boolean;
  hoverVisibility?: TextHoverVisibility;
};

export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  {
    animationKey,
    animate: shouldAnimate = false,
    as,
    children,
    emphasis,
    size,
    title = false,
    hoverVisibility = "always",
    ...props
  },
  ref,
) {
  const Component = (as ?? "span") as React.ElementType;
  const animatedContent = useAnimatedTextContent({
    animationKey,
    animate: shouldAnimate && typeof children === "string",
    text: typeof children === "string" ? children : "",
  });

  return (
    <Component
      {...props}
      ref={ref}
      className={
        props.className
          ? `dn-base-ui-text ${props.className}`
          : "dn-base-ui-text"
      }
      data-dn-emphasis={emphasis}
      data-dn-size={size}
      data-dn-text-title={title ? "" : undefined}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
    >
      {typeof children === "string" ? animatedContent : children}
    </Component>
  );
});

Text.displayName = "Text";
