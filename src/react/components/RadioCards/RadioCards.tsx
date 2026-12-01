import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import {
  choiceCardAttributes,
  choiceCardsStyle,
  type ChoiceCardItem,
  type ChoiceCardsLayoutProps,
} from "../../shared/choiceCard";
import { Field, type FieldOrientation } from "../Field/Field";
import { Text } from "../Text/Text";
import "../RadioGroup/RadioGroup.css";

export type RadioCardsItem = ChoiceCardItem &
  Pick<React.ComponentPropsWithoutRef<typeof BaseRadio.Root>, "inputRef">;

export type RadioCardsProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseRadioGroup>,
  "children"
> &
  ChoiceCardsLayoutProps & {
    items: RadioCardsItem[];
    label?: React.ReactNode;
    hint?: React.ReactNode;
    errorMessage?: React.ReactNode;
    fieldOrientation?: FieldOrientation;
  };

export const RadioCards = React.forwardRef<
  React.ComponentRef<typeof BaseRadioGroup>,
  RadioCardsProps
>(function RadioCards(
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
    disabled,
    readOnly,
    required,
    className,
    style,
    ...groupProps
  },
  ref,
) {
  const group = (
    <BaseRadioGroup
      {...groupProps}
      ref={ref}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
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
          ...item
        } = choice;
        const hasCustomContent = content !== undefined;
        return (
          <BaseRadio.Root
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
          >
            {showIndicator ? (
              <span
                aria-hidden
                className="dn-base-ui-radio-control"
                data-dn-border="none"
                data-dn-radius="full"
              >
                <BaseRadio.Indicator
                  className="dn-base-ui-radio-indicator"
                  data-dn-radius="full"
                />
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
          </BaseRadio.Root>
        );
      })}
    </BaseRadioGroup>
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

RadioCards.displayName = "RadioCards";
