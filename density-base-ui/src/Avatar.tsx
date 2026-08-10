import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import "./Avatar.css";

const avatarSizeAttributes = {
  small: "sm",
  medium: "md",
  large: "lg",
} as const;

export type AvatarSize = keyof typeof avatarSizeAttributes;

export type AvatarProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseAvatar.Root>,
  "children"
> & {
  alt: string;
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
    delay = 0,
    fallback,
    size = "medium",
    src,
    ...rootProps
  } = props;

  const rootClassName =
    className == null ? "dn-base-ui-avatar" : `dn-base-ui-avatar ${className}`;

  return (
    <BaseAvatar.Root
      ref={ref}
      className={rootClassName}
      data-dn-size={avatarSizeAttributes[size]}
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
