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

export type ToolbarRootProps = BaseToolbarRootProps & {
  "density-level"?: DensityLevel;
  "density-size"?: DensitySize;
};
export type ToolbarGroupProps = BaseToolbarGroupProps;
export type ToolbarLinkProps = BaseToolbarLinkProps;
export type ToolbarSeparatorProps = BaseToolbarSeparatorProps;
export type ToolbarButtonEmphasis = DensityEmphasis;
export type ToolbarButtonPresentation = Extract<DensityPresentation, "button">;
export type ToolbarButtonSize = DensitySize;
export type ToolbarButtonProps = BaseToolbarButtonProps & {
  "density-emphasis"?: ToolbarButtonEmphasis;
  "density-presentation"?: ToolbarButtonPresentation;
  "density-size"?: ToolbarButtonSize;
};
export type ToolbarInputPresentation = Extract<DensityPresentation, "input">;
export type ToolbarInputSize = DensitySize;
export type ToolbarInputProps = BaseToolbarInputProps & {
  "density-presentation"?: ToolbarInputPresentation;
  "density-size"?: ToolbarInputSize;
};

const ToolbarRoot = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Root>,
  ToolbarRootProps
>((props, ref) => {
  const {
    "density-level": level = "3",
    "density-size": size = "lg",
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

const ToolbarGroup = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Group>,
  ToolbarGroupProps
>((props, ref) => {
  return <BaseToolbar.Group ref={ref} {...props} />;
});

const ToolbarButton = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Button>,
  ToolbarButtonProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "lg",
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

const ToolbarLink = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Link>,
  ToolbarLinkProps
>((props, ref) => {
  return <BaseToolbar.Link ref={ref} {...props} />;
});

const ToolbarInput = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Input>,
  ToolbarInputProps
>((props, ref) => {
  const {
    "density-presentation": presentation = "input",
    "density-size": size = "lg",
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

const ToolbarSeparator = React.forwardRef<
  React.ComponentRef<typeof BaseToolbar.Separator>,
  ToolbarSeparatorProps
>((props, ref) => {
  return <BaseToolbar.Separator ref={ref} {...props} />;
});

ToolbarRoot.displayName = "Toolbar.Root";
ToolbarGroup.displayName = "Toolbar.Group";
ToolbarButton.displayName = "Toolbar.Button";
ToolbarLink.displayName = "Toolbar.Link";
ToolbarInput.displayName = "Toolbar.Input";
ToolbarSeparator.displayName = "Toolbar.Separator";

export const Toolbar = {
  Root: ToolbarRoot,
  Group: ToolbarGroup,
  Button: ToolbarButton,
  Link: ToolbarLink,
  Input: ToolbarInput,
  Separator: ToolbarSeparator,
};
