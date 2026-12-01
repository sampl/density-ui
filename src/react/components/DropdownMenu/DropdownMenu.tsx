import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import type {
  DensityColor,
  DensityDepth,
  DensityPadding,
  DensitySize,
  DensityOrientation,
} from "../../../core/index";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import { ListRow } from "../List/ListRow";
import "./DropdownMenu.css";
import "../../shared/overlayMotion.css";

export type DropdownMenuItemSize = DensitySize;
export type DropdownMenuItemColor = DensityColor;
export type DropdownMenuPopupDepth = DensityDepth;
export type DropdownMenuPadding = DensityPadding;

type DropdownMenuRowContent = {
  id: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  textValue?: string;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  color?: DropdownMenuItemColor;
};

export type DropdownMenuItem =
  | (DropdownMenuRowContent & {
      type?: "item";
      disabled?: boolean;
      onClick?: () => void;
    })
  | (DropdownMenuRowContent & {
      type: "link";
      href: string;
      target?: React.HTMLAttributeAnchorTarget;
      rel?: string;
    })
  | (DropdownMenuRowContent & {
      type: "submenu";
      disabled?: boolean;
      items: DropdownMenuItem[];
    })
  | { type: "separator"; id: string };

type DropdownMenuPosition = Pick<
  React.ComponentPropsWithoutRef<typeof BaseMenu.Positioner>,
  "side" | "align" | "sideOffset" | "alignOffset"
>;

type DropdownMenuPresentation = {
  size?: DropdownMenuItemSize;
  depth?: DropdownMenuPopupDepth;
  padding?: DropdownMenuPadding;
  textOrientation?: DensityOrientation;
};

export type DropdownMenuProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseMenu.Root>,
  "children"
> &
  DropdownMenuPosition &
  DropdownMenuPresentation & {
    trigger: React.ReactElement;
    items: DropdownMenuItem[];
  };

// Item behavior stays with Base UI; ListRow supplies only the shared row anatomy.
const DropdownMenuRow = ({
  item,
  size,
  depth,
  padding,
  textOrientation,
}: DropdownMenuPresentation & { item: DropdownMenuItem }) => {
  if (item.type === "separator") {
    return (
      <BaseMenu.Separator className="dn-base-ui-dropdown-menu-separator" />
    );
  }

  const row = (
    <ListRow
      padding={padding}
      as={item.type === "link" ? "a" : "div"}
      className="dn-base-ui-dropdown-menu-item"
      title={item.title}
      subtitle={item.subtitle}
      textOrientation={textOrientation}
      childrenStart={item.childrenStart}
      childrenEnd={
        item.type === "submenu" ? (
          <span className="dn-base-ui-dropdown-menu-trailing">
            {item.childrenEnd}
            <ChevronRight className="dn-base-ui-dropdown-menu-chevron" />
          </span>
        ) : (
          item.childrenEnd
        )
      }
      size={size}
      data-dn-color={item.color}
      data-dn-clickable="semantic-ghost"
      emphasis="primary"
    />
  );

  if (item.type === "submenu") {
    return (
      <BaseMenu.SubmenuRoot>
        <BaseMenu.SubmenuTrigger
          disabled={item.disabled}
          label={item.textValue}
          render={row}
        />
        <DropdownMenuContent
          items={item.items}
          size={size}
          depth={depth}
          padding={padding}
          textOrientation={textOrientation}
          side="inline-end"
          align="start"
        />
      </BaseMenu.SubmenuRoot>
    );
  }

  if (item.type === "link") {
    return (
      <BaseMenu.LinkItem
        href={item.href}
        target={item.target}
        rel={item.rel}
        label={item.textValue}
        closeOnClick
        render={row}
      />
    );
  }

  return (
    <BaseMenu.Item
      disabled={item.disabled}
      onClick={item.onClick}
      label={item.textValue}
      render={row}
    />
  );
};

const DropdownMenuContent = ({
  items,
  size,
  depth,
  padding,
  textOrientation,
  ...position
}: DropdownMenuPresentation &
  DropdownMenuPosition & { items: DropdownMenuItem[] }) => (
  <BaseMenu.Portal>
    <BaseMenu.Positioner
      className="dn-base-ui-dropdown-menu-positioner"
      {...position}
    >
      <BaseMenu.Popup
        className="dn-base-ui-dropdown-menu-popup dn-overlay-motion dn-overlay-motion-anchored"
        data-dn-size={size}
        data-dn-depth={depth}
        data-dn-padding={padding}
        data-dn-radius="sm"
        data-dn-shadow="md"
      >
        {items.map((item) => (
          <DropdownMenuRow
            key={item.id}
            item={item}
            size={size}
            depth={depth}
            padding={padding}
            textOrientation={textOrientation}
          />
        ))}
      </BaseMenu.Popup>
    </BaseMenu.Positioner>
  </BaseMenu.Portal>
);

export const DropdownMenu = ({
  trigger,
  items,
  size,
  depth = 0,
  padding = "md",
  textOrientation = "vertical",
  side = "bottom",
  align = "start",
  sideOffset = 0,
  alignOffset = 0,
  ...rootProps
}: DropdownMenuProps) => (
  <BaseMenu.Root {...rootProps}>
    <BaseMenu.Trigger render={trigger} />
    <DropdownMenuContent
      items={items}
      size={size}
      depth={depth}
      padding={padding}
      textOrientation={textOrientation}
      side={side}
      align={align}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
    />
  </BaseMenu.Root>
);

DropdownMenu.displayName = "DropdownMenu";
