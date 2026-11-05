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
    size,
    depth,
    gap,
    rows = 1,
    showIndicator = false,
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
      data-dn-size={size}
      data-dn-gap={gap}
      style={choiceCardsStyle(items.length, rows, style)}
    >
      {items.map(
        ({
          label: content,
          disabled: itemDisabled,
          readOnly: itemReadOnly,
          required: itemRequired,
          ...item
        }) => (
          <BaseRadio.Root
            {...item}
            {...choiceCardAttributes}
            key={item.value}
            render={<div />}
            className="dn-base-ui-choice-card"
            data-dn-depth={depth}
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
            <div className="dn-base-ui-choice-card-content">{content}</div>
          </BaseRadio.Root>
        ),
      )}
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
