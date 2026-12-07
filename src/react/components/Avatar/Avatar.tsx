import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { type DensityColor } from "../../../core/index";
import type { PhysicalSize } from "../../shared/physicalSize";
import "../../shared/physicalSize.css";
import "./Avatar.css";

export type AvatarSize = PhysicalSize;

export type AvatarProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseAvatar.Root>,
  "children" | "color"
> & {
  alt: string;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  color?: DensityColor;
  delay?: number;
  fallback: string;
  size?: AvatarSize;
  src?: string;
};

export const Avatar = React.forwardRef<
  React.ComponentRef<typeof BaseAvatar.Root>,
  AvatarProps
>((props, ref) => {
  const {
    alt,
    childrenStart,
    childrenEnd,
    className,
    color,
    delay = 0,
    fallback,
    size,
    src,
    style,
    ...rootProps
  } = props;

  const rootClassName =
    className == null ? "dn-base-ui-avatar" : `dn-base-ui-avatar ${className}`;
  const borderStyle: React.CSSProperties = {
    borderColor: "var(--dn-color-current-foreground)",
    borderStyle: "solid",
    borderWidth: "calc(2px * var(--dn-avatar-scale, 1))",
  };
  const rootStyle: AvatarProps["style"] =
    color == null
      ? style
      : typeof style === "function"
        ? (state) => ({ ...borderStyle, ...style(state) })
        : { ...borderStyle, ...style };

  return (
    <BaseAvatar.Root
      ref={ref}
      className={rootClassName}
      data-dn-color={color}
      data-dn-avatar-ring={color == null ? undefined : ""}
      data-dn-radius="full"
      data-dn-size={size}
      style={rootStyle}
      {...rootProps}
    >
      {src != null ? (
        <BaseAvatar.Image
          alt={alt}
          className="dn-base-ui-avatar-image"
          data-dn-radius="full"
          src={src}
        />
      ) : null}
      <BaseAvatar.Fallback
        className="dn-base-ui-avatar-fallback"
        data-dn-radius="full"
        delay={delay}
      >
        {fallback}
      </BaseAvatar.Fallback>
      {childrenStart != null ? (
        <span className="dn-base-ui-avatar-start" data-dn-radius="full">
          {childrenStart}
        </span>
      ) : null}
      {childrenEnd != null ? (
        <span className="dn-base-ui-avatar-end" data-dn-radius="full">
          {childrenEnd}
        </span>
      ) : null}
    </BaseAvatar.Root>
  );
});

Avatar.displayName = "Avatar";
