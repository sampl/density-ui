import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensitySize,
} from "../../../core/index";
import { Field, type FieldOrientation } from "../Field/Field";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import { ListItem } from "../ListItem/ListItem";
import { Text } from "../Text/Text";
import "../../shared/icons/supporting-icons.css";
import "./Select.css";
import "../../shared/overlayMotion.css";

export type SelectButtonEmphasis = DensityEmphasis;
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
  "aria-label"?: string;
  "aria-labelledby"?: string;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  placeholder?: React.ReactNode;
  childrenStart?: React.ReactNode;
  icon?: React.ReactNode;
  showChevron?: boolean;
  appearance?: DensityAppearance;
  emphasis?: SelectButtonEmphasis;
  size?: SelectButtonSize;
};

const defaultSelectIcon = (
  <ChevronRight className="dn-base-ui-select-caret dn-supporting-icon dn-indicator-sm" />
);

export const Select = (props: SelectProps) => {
  const {
    items,
    label,
    hint,
    errorMessage,
    fieldOrientation,
    placeholder,
    childrenStart,
    icon = defaultSelectIcon,
    showChevron = true,
    appearance,
    emphasis,
    size,
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-label": ariaLabel,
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
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      title={<BaseSelect.Value placeholder={placeholder} />}
      childrenStart={childrenStart}
      childrenEnd={
        showChevron ? (
          <BaseSelect.Icon className="dn-base-ui-select-icon">
            {icon}
          </BaseSelect.Icon>
        ) : null
      }
      className="dn-base-ui-select-trigger"
      data-dn-appearance={appearance}
      emphasis={emphasis}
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
        <BaseSelect.Positioner
          align="start"
          alignItemWithTrigger={false}
          className="dn-base-ui-select-positioner"
        >
          <BaseSelect.Popup
            className="dn-base-ui-select-popup dn-overlay-motion dn-overlay-motion-anchored"
            data-dn-radius="sm"
            data-dn-shadow="md"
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
                      <Text size="xs" emphasis="secondary">
                        {item.label}
                      </Text>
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
