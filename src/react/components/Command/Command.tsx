import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type {
  DensityColor,
  DensityDepth,
  DensityPadding,
  DensitySize,
  DensityOrientation,
} from "../../../core/index";
import "../Dialog/Dialog.css";
import { ListRow } from "../List/ListRow";
import "./Command.css";
import "../../shared/overlayMotion.css";

export type CommandItemSize = DensitySize;
export type CommandItemColor = DensityColor;
export type CommandDepth = DensityDepth;
export type CommandPadding = DensityPadding;

export type CommandItem = {
  id: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  keywords?: string[];
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  icon?: React.ReactNode;
  shortcut?: React.ReactNode;
  disabled?: boolean;
  color?: CommandItemColor;
  onSelect: () => void;
};

export type CommandGroup = {
  id: string;
  label?: React.ReactNode;
  items: CommandItem[];
};

export type CommandProps = {
  items: CommandGroup[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  inputValue: string;
  onInputValueChange: (value: string) => void;
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  placeholder?: string;
  emptyLabel?: React.ReactNode;
  size?: CommandItemSize;
  depth?: CommandDepth;
  padding?: CommandPadding;
  backdrop?: boolean;
  textOrientation?: DensityOrientation;
};

const getSearchText = (value: React.ReactNode): string => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(getSearchText).join(" ");
  }

  if (React.isValidElement<{ children?: React.ReactNode }>(value)) {
    return getSearchText(value.props.children);
  }

  return "";
};

const includesSearchQuery = (item: CommandItem, searchQuery: string) => {
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();

  if (normalizedQuery.length === 0) {
    return true;
  }

  const searchValue = [getSearchText(item.title), ...(item.keywords ?? [])]
    .join(" ")
    .toLocaleLowerCase();

  return searchValue.includes(normalizedQuery);
};

export const Command = (props: CommandProps) => {
  const {
    items,
    open,
    onOpenChange,
    inputValue,
    onInputValueChange,
    trigger,
    title = "Command palette",
    placeholder = "Type a command or search…",
    emptyLabel = "No results found.",
    size,
    depth = 0,
    padding = "md",
    backdrop = true,
    textOrientation = "vertical",
  } = props;
  const filteredGroups = items
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        includesSearchQuery(item, inputValue),
      ),
    }))
    .filter((group) => group.items.length > 0);
  const filteredItems = filteredGroups.flatMap((group) => group.items);

  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger != null ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal>
        {backdrop && (
          <BaseDialog.Backdrop className="dn-base-ui-command-backdrop dn-overlay-motion dn-overlay-motion-backdrop" />
        )}
        <BaseDialog.Popup
          className="dn-base-ui-dialog-popup dn-base-ui-command-popup dn-overlay-motion dn-overlay-motion-modal"
          data-dn-depth={depth}
          data-dn-gap="3xl"
          data-dn-padding={padding}
          data-dn-radius="sm"
          data-dn-shadow="3xl"
          data-dn-size={size}
        >
          <BaseDialog.Title className="dn-base-ui-command-title">
            {title}
          </BaseDialog.Title>
          <BaseCombobox.Root<CommandItem>
            inline
            open={open}
            onOpenChange={onOpenChange}
            inputValue={inputValue}
            onInputValueChange={(value) => onInputValueChange(value)}
            items={filteredItems}
            value={null}
          >
            <BaseCombobox.Input
              autoFocus
              className="dn-base-ui-command-input"
              placeholder={placeholder}
              data-dn-typable=""
              data-dn-appearance="filled"
              data-dn-emphasis="primary"
              data-dn-radius="sm"
              data-dn-size={size}
            />
            <BaseCombobox.List className="dn-base-ui-command-list">
              {filteredGroups.length === 0 ? (
                <BaseCombobox.Empty className="dn-base-ui-command-empty">
                  {emptyLabel}
                </BaseCombobox.Empty>
              ) : (
                filteredGroups.map((group) => (
                  <BaseCombobox.Group
                    key={group.id}
                    className="dn-base-ui-command-group"
                  >
                    {group.label != null ? (
                      <BaseCombobox.GroupLabel className="dn-base-ui-command-group-label">
                        {group.label}
                      </BaseCombobox.GroupLabel>
                    ) : null}
                    {group.items.map((item) => (
                      <ListRow
                        as={BaseCombobox.Item}
                        padding={padding}
                        key={item.id}
                        className="dn-base-ui-command-item"
                        value={item}
                        title={item.title}
                        subtitle={item.subtitle}
                        textOrientation={textOrientation}
                        childrenStart={
                          item.childrenStart !== undefined
                            ? item.childrenStart
                            : item.icon
                        }
                        childrenEnd={
                          item.childrenEnd !== undefined
                            ? item.childrenEnd
                            : item.shortcut
                        }
                        disabled={item.disabled}
                        size={size}
                        data-dn-color={item.color}
                        data-dn-clickable="semantic-ghost"
                        onClick={() => {
                          if (item.disabled) {
                            return;
                          }

                          onOpenChange(false);
                          item.onSelect();
                        }}
                      />
                    ))}
                  </BaseCombobox.Group>
                ))
              )}
            </BaseCombobox.List>
          </BaseCombobox.Root>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};

Command.displayName = "Command";
