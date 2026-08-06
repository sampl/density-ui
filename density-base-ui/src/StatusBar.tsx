import * as React from "react";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import type {
  ToolbarButtonProps as BaseToolbarButtonProps,
  ToolbarGroupProps as BaseToolbarGroupProps,
  ToolbarInputProps as BaseToolbarInputProps,
  ToolbarLinkProps as BaseToolbarLinkProps,
  ToolbarRootProps as BaseToolbarRootProps,
  ToolbarSeparatorProps as BaseToolbarSeparatorProps,
} from "@base-ui/react/toolbar";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type StatusBarRootProps = BaseToolbarRootProps & {
  "density-level"?: DensityLevel;
  "density-size"?: DensitySize;
};
export type StatusBarGroupProps = BaseToolbarGroupProps;
export type StatusBarLinkProps = BaseToolbarLinkProps;
export type StatusBarSeparatorProps = BaseToolbarSeparatorProps;
export type StatusBarButtonEmphasis = DensityEmphasis;
export type StatusBarButtonPresentation = Extract<DensityPresentation, "button">;
export type StatusBarButtonSize = DensitySize;
export type StatusBarButtonProps = BaseToolbarButtonProps & {
  "density-emphasis"?: StatusBarButtonEmphasis;
  "density-presentation"?: StatusBarButtonPresentation;
  "density-size"?: StatusBarButtonSize;
};
export type StatusBarInputPresentation = Extract<DensityPresentation, "input">;
export type StatusBarInputSize = DensitySize;
export type StatusBarInputProps = BaseToolbarInputProps & {
  "density-presentation"?: StatusBarInputPresentation;
  "density-size"?: StatusBarInputSize;
};

const StatusBarRoot = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Root>,
  StatusBarRootProps
>((props, ref) => {
  const {
    "density-level": level = "3",
    "density-size": size = "sm",
    ...rootProps
  } = props;

  return (
    <BaseToolbar.Root
      ref={ref}
      data-dn-level={level}
      data-dn-size={size}
      {...rootProps}
    />
  );
});

const StatusBarGroup = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Group>,
  StatusBarGroupProps
>((props, ref) => {
  return <BaseToolbar.Group ref={ref} {...props} />;
});

const StatusBarButton = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Button>,
  StatusBarButtonProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "sm",
    ...buttonProps
  } = props;

  return (
    <BaseToolbar.Button
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...buttonProps}
    />
  );
});

const StatusBarLink = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Link>,
  StatusBarLinkProps
>((props, ref) => {
  return <BaseToolbar.Link ref={ref} {...props} />;
});

const StatusBarInput = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Input>,
  StatusBarInputProps
>((props, ref) => {
  const {
    "density-presentation": presentation = "input",
    "density-size": size = "sm",
    ...inputProps
  } = props;

  return (
    <BaseToolbar.Input
      ref={ref}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...inputProps}
    />
  );
});

const StatusBarSeparator = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Separator>,
  StatusBarSeparatorProps
>((props, ref) => {
  return <BaseToolbar.Separator ref={ref} {...props} />;
});

StatusBarRoot.displayName = "StatusBar.Root";
StatusBarGroup.displayName = "StatusBar.Group";
StatusBarButton.displayName = "StatusBar.Button";
StatusBarLink.displayName = "StatusBar.Link";
StatusBarInput.displayName = "StatusBar.Input";
StatusBarSeparator.displayName = "StatusBar.Separator";

export const StatusBar = {
  Root: StatusBarRoot,
  Group: StatusBarGroup,
  Button: StatusBarButton,
  Link: StatusBarLink,
  Input: StatusBarInput,
  Separator: StatusBarSeparator,
};
