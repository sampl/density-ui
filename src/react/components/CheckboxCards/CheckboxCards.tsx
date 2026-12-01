import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import {
  choiceCardAttributes,
  choiceCardsStyle,
  type ChoiceCardItem,
  type ChoiceCardsLayoutProps,
} from "../../shared/choiceCard";
import { Checkmark } from "../Checkbox/Checkmark";
import { Field, type FieldOrientation } from "../Field/Field";
import { Text } from "../Text/Text";
import "../Checkbox/Checkbox.css";

export type CheckboxCardsItem = ChoiceCardItem &
  Pick<
    React.ComponentPropsWithoutRef<typeof BaseCheckbox.Root>,
    "name" | "form" | "uncheckedValue" | "inputRef"
  >;

export type CheckboxCardsProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseCheckboxGroup>,
  "children"
> &
  ChoiceCardsLayoutProps & {
    items: CheckboxCardsItem[];
    label?: React.ReactNode;
    hint?: React.ReactNode;
    errorMessage?: React.ReactNode;
    fieldOrientation?: FieldOrientation;
    name?: string;
    form?: string;
    readOnly?: boolean;
    required?: boolean;
  };

export const CheckboxCards = React.forwardRef<
  React.ComponentRef<typeof BaseCheckboxGroup>,
  CheckboxCardsProps
>(function CheckboxCards(
  {
    items,
    label,
    hint,
    errorMessage,
    fieldOrientation,
    padding = "md",
    size,
    depth,
    gap,
    rows = 1,
    showIndicator = false,
    textOrientation = "vertical",
    name,
    form,
    readOnly,
    required,
    disabled,
    className,
    style,
    ...groupProps
  },
  ref,
) {
  const group = (
    <BaseCheckboxGroup
      {...groupProps}
      ref={ref}
      disabled={disabled}
      className={(state) =>
        [
          "dn-base-ui-choice-cards",
          typeof className === "function" ? className(state) : className,
        ]
          .filter(Boolean)
          .join(" ")
      }
      data-dn-padding={padding}
      data-dn-size={size}
      data-dn-gap={gap}
      style={choiceCardsStyle(items.length, rows, style)}
    >
      {items.map((choice) => {
        const {
          title,
          content,
          subtitle,
          disabled: itemDisabled,
          readOnly: itemReadOnly,
          required: itemRequired,
          name: itemName,
          form: itemForm,
          ...item
        } = choice;
        const hasCustomContent = content !== undefined;
        return (
          <BaseCheckbox.Root
            {...item}
            {...choiceCardAttributes}
            key={item.value}
            render={<div />}
            className="dn-base-ui-choice-card"
            data-dn-depth={depth}
            data-dn-choice-has-title={hasCustomContent ? undefined : ""}
            data-dn-choice-has-subtitle={
              !hasCustomContent && subtitle != null ? "" : undefined
            }
            data-dn-show-indicator={showIndicator ? "" : undefined}
            disabled={disabled || itemDisabled}
            readOnly={readOnly || itemReadOnly}
            required={required || itemRequired}
            name={itemName ?? name}
            form={itemForm ?? form}
          >
            {showIndicator ? (
              <span
                aria-hidden
                className="dn-base-ui-checkbox-control"
                data-dn-border="none"
                data-dn-radius="xs"
              >
                <BaseCheckbox.Indicator className="dn-base-ui-checkbox-indicator">
                  <Checkmark />
                </BaseCheckbox.Indicator>
              </span>
            ) : null}
            {hasCustomContent ? (
              <div className="dn-base-ui-choice-card-content">{content}</div>
            ) : (
              <div
                className="dn-base-ui-choice-card-content dn-base-ui-choice-text"
                data-dn-title-pair=""
                data-dn-orientation={textOrientation}
              >
                <Text as="div" title data-dn-title-pair-title="">
                  {title}
                </Text>
                {subtitle != null ? (
                  <div
                    className="dn-base-ui-choice-subtitle"
                    data-dn-title-pair-subtitle=""
                  >
                    {subtitle}
                  </div>
                ) : null}
              </div>
            )}
          </BaseCheckbox.Root>
        );
      })}
    </BaseCheckboxGroup>
  );

  if (label == null && hint == null && errorMessage == null) {
    return group;
  }

  return (
    <Field
      label={label}
      hint={hint}
      errorMessage={errorMessage}
      orientation={fieldOrientation}
    >
      {group}
    </Field>
  );
});

CheckboxCards.displayName = "CheckboxCards";
