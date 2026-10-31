import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import { Field, type FieldOrientation } from "../Field/Field";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import { ListItem } from "../ListItem/ListItem";
import { Label } from "../Label/Label";
import "./Select.css";

export type SelectButtonEmphasis = DensityEmphasis;
export type SelectPadding = DensityPadding;
export type SelectButtonSize = DensitySize;

export type SelectItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type SelectGroup = {
  label: React.ReactNode;
  items: SelectItem[];
};

export type SelectProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseSelect.Root>,
  "items"
> & {
  items: SelectItem[] | SelectGroup[];
  id?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  placeholder?: React.ReactNode;
  icon?: React.ReactNode;
  emphasis?: SelectButtonEmphasis;
  /** Controls the popup surface inset. */
  padding?: SelectPadding;
  size?: SelectButtonSize;
};

const defaultSelectIcon = <ChevronRight className="dn-base-ui-select-caret" />;

export const Select = (props: SelectProps) => {
  const {
    items,
    label,
    hint,
    errorMessage,
    fieldOrientation,
    placeholder,
    icon = defaultSelectIcon,
    emphasis,
    padding = true,
    size,
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    ...rootProps
  } = props;
  // Base UI resolves selected labels from leaves, independently of popup groups.
  const leafItems = items.flatMap((item) =>
    "items" in item ? item.items : [item],
  );
  const renderItem = (item: SelectItem) => (
    <BaseSelect.Item
      key={item.value}
      value={item.value}
      disabled={item.disabled}
      render={(itemProps, state) => (
        <ListItem
          {...itemProps}
          as="div"
          active={state.selected}
          className="dn-base-ui-select-item"
          data-dn-radius="xs"
          title={
            <BaseSelect.ItemText className="dn-base-ui-select-text">
              {item.label}
            </BaseSelect.ItemText>
          }
          size={size}
        />
      )}
    />
  );
  const trigger = (
    <ListItem
      as={BaseSelect.Trigger}
      id={id}
      aria-describedby={ariaDescribedBy}
      aria-labelledby={ariaLabelledBy}
      title={<BaseSelect.Value placeholder={placeholder} />}
      childrenEnd={
        <BaseSelect.Icon className="dn-base-ui-select-icon">
          {icon}
        </BaseSelect.Icon>
      }
      className="dn-base-ui-select-trigger"
      data-dn-emphasis={emphasis}
      data-dn-radius="sm"
      size={size}
    />
  );

  return (
    <BaseSelect.Root {...rootProps} items={leafItems}>
      {label != null || hint != null || errorMessage != null ? (
        <Field
          label={label}
          hint={hint}
          errorMessage={errorMessage}
          orientation={fieldOrientation}
        >
          {trigger}
        </Field>
      ) : (
        trigger
      )}
      <BaseSelect.Portal>
        <BaseSelect.Positioner className="dn-base-ui-select-positioner">
          <BaseSelect.Popup
            className="dn-base-ui-select-popup"
            data-dn-radius="sm"
            data-dn-shadow="md"
            data-dn-padding={padding ? undefined : "false"}
            data-dn-size={size}
          >
            <BaseSelect.List className="dn-base-ui-select-list">
              {items.map((item, groupIndex) =>
                "items" in item ? (
                  <BaseSelect.Group
                    key={groupIndex}
                    className="dn-base-ui-select-group"
                  >
                    <BaseSelect.GroupLabel className="dn-base-ui-select-group-label">
                      <Label size="xs" emphasis="secondary">
                        {item.label}
                      </Label>
                    </BaseSelect.GroupLabel>
                    {item.items.map(renderItem)}
                  </BaseSelect.Group>
                ) : (
                  renderItem(item)
                ),
              )}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
};

Select.displayName = "Select";
