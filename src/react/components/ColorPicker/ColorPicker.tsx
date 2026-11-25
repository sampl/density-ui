import * as React from "react";
import { Field } from "../Field/Field";
import { InputFrame } from "../../shared/InputFrame";
import type { NativePickerProps } from "../../shared/NativePicker";
import "./ColorPicker.css";

export type ColorPickerProps = Omit<NativePickerProps, "min" | "max" | "step">;

function normalizeHex(value: string) {
  if (/^#[\da-f]{6}$/i.test(value)) return value.toLowerCase();
  if (/^#[\da-f]{3}$/i.test(value)) {
    return `#${[...value.slice(1)].map((digit) => digit + digit).join("")}`.toLowerCase();
  }
  return null;
}

type ColorPickerControlProps = Omit<
  ColorPickerProps,
  "label" | "hint" | "errorMessage" | "fieldOrientation"
>;

const ColorPickerControl = React.forwardRef<
  HTMLInputElement,
  ColorPickerControlProps
>(function ColorPickerControl(
  {
    value,
    onValueChange,
    appearance,
    emphasis,
    size,
    childrenStart,
    childrenEnd,
    disabled,
    readOnly,
    name,
    form,
    onBlur,
    ...inputProps
  },
  ref,
) {
  const canonicalValue = normalizeHex(value) ?? "";
  const swatchActionId = React.useId();
  const [editing, setEditing] = React.useState({
    value,
    draft: canonicalValue,
  });

  // Keep partial typing across our own updates, but adopt caller-owned resets.
  if (editing.value !== value) {
    setEditing({ value, draft: canonicalValue });
  }

  function updateDraft(draft: string) {
    const nextValue = normalizeHex(draft);
    setEditing({ value: nextValue ?? value, draft });
    if (nextValue != null) onValueChange(nextValue);
  }

  return (
    <InputFrame
      appearance={appearance}
      emphasis={emphasis}
      size={size}
      childrenStart={
        <>
          <span hidden id={swatchActionId}>
            Choose color for
          </span>
          <input
            aria-label={
              inputProps["aria-label"]
                ? `Choose color for ${inputProps["aria-label"]}`
                : "Choose color"
            }
            aria-labelledby={
              inputProps["aria-labelledby"]
                ? `${swatchActionId} ${inputProps["aria-labelledby"]}`
                : undefined
            }
            aria-describedby={inputProps["aria-describedby"]}
            className="dn-base-ui-color-picker-swatch"
            data-dn-radius="2xs"
            type="color"
            value={canonicalValue || "#000000"}
            disabled={disabled || readOnly}
            onChange={(event) => {
              const nextValue = event.currentTarget.value.toLowerCase();
              setEditing({ value: nextValue, draft: nextValue });
              onValueChange(nextValue);
            }}
          />
          {childrenStart}
        </>
      }
      childrenEnd={childrenEnd}
    >
      <input
        {...inputProps}
        ref={ref}
        type="text"
        value={editing.draft}
        disabled={disabled}
        readOnly={readOnly}
        form={form}
        pattern="#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?"
        spellCheck={false}
        onChange={(event) => updateDraft(event.currentTarget.value)}
        onBlur={(event) => {
          setEditing({ value, draft: canonicalValue });
          onBlur?.(event);
        }}
      />
      {/* Submit the controlled color once, independent of an unfinished draft. */}
      <input
        type="hidden"
        name={name}
        form={form}
        value={canonicalValue}
        disabled={disabled}
      />
    </InputFrame>
  );
});

export const ColorPicker: React.ForwardRefExoticComponent<
  ColorPickerProps & React.RefAttributes<HTMLInputElement>
> = React.forwardRef<HTMLInputElement, ColorPickerProps>(function ColorPicker(
  { label, hint, errorMessage, fieldOrientation, ...inputProps },
  ref,
) {
  const input = <ColorPickerControl ref={ref} {...inputProps} />;
  if (label == null && hint == null && errorMessage == null) return input;

  return (
    <Field
      label={label}
      hint={hint}
      errorMessage={errorMessage}
      orientation={fieldOrientation}
    >
      {input}
    </Field>
  );
});
