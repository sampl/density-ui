import type {
  DensityEmphasis,
  DensityFontFamily,
  DensityHoverVisibility,
  DensitySize,
} from "../../../core/index";
import * as React from "react";
import { useAnimatedTextContent } from "./useAnimatedTextContent";
import "./Text.css";

export type TextEmphasis = DensityEmphasis;
export type TextHoverVisibility = DensityHoverVisibility;

export type TextProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  animationKey?: React.Key;
  animate?: boolean;
  as?: React.ElementType;
  emphasis?: TextEmphasis;
  fontFamily?: DensityFontFamily;
  size?: DensitySize;
  title?: boolean;
  hoverVisibility?: TextHoverVisibility;
  wrap?: boolean;
};

export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  {
    animationKey,
    animate: shouldAnimate = false,
    as,
    children,
    emphasis,
    fontFamily,
    size,
    title = false,
    hoverVisibility = "always",
    wrap,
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
      data-dn-font-family={fontFamily}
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
      data-dn-text-wrap={wrap}
      data-dn-reveal-target={
        hoverVisibility === "always" ? undefined : hoverVisibility
      }
    >
      {typeof children === "string" ? animatedContent : children}
    </Component>
  );
});

Text.displayName = "Text";
