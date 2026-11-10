import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { densityColors, type DensitySize } from "../../../core/index";
import "./Avatar.css";

export type AvatarSize = DensitySize;

export type AvatarProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseAvatar.Root>,
  "children"
> & {
  alt: string;
  color?: string;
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
    borderColor: densityColors.some((semanticColor) => semanticColor === color)
      ? `var(--dn-color-${color}-foreground)`
      : color,
    borderStyle: "solid",
    borderWidth: 2,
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
          src={src}
        />
      ) : null}
      <BaseAvatar.Fallback className="dn-base-ui-avatar-fallback" delay={delay}>
        {fallback}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
});

Avatar.displayName = "Avatar";
