import { createRef, useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TimePicker } from "../../index";

describe("TimePicker", () => {
  it("reports native string values and an empty string when cleared", () => {
    const onValueChange = vi.fn();
    function Example() {
      const [value, setValue] = useState("09:30");
      return (
        <TimePicker
          label="Selection"
          value={value}
          onValueChange={(next) => {
            onValueChange(next);
            setValue(next);
          }}
        />
      );
    }
    render(<Example />);
    const input = screen.getByLabelText<HTMLInputElement>("Selection");
    expect(input.type).toBe("time");
    expect(input.value).toBe("09:30");
    fireEvent.change(input, { target: { value: "10:45" } });
    expect(onValueChange).toHaveBeenLastCalledWith("10:45");
    expect(input.value).toBe("10:45");
    fireEvent.change(input, { target: { value: "" } });
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(input.value).toBe("");
  });

  it("preserves field semantics, native constraints, form values, and the input ref", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <form aria-label="Settings">
        <TimePicker
          ref={ref}
          id="selection"
          label="Selection"
          name="selection"
          value="09:30"
          onValueChange={vi.fn()}
          min="09:00"
          max="17:00"
          step={1}
          required
          errorMessage="Check the selection"
          childrenStart="From"
          childrenEnd="Local"
          appearance="outline"
          emphasis="secondary"
          size="lg"
        />
      </form>,
    );
    const input = screen.getByLabelText<HTMLInputElement>("Selection");
    expect(ref.current).toBe(input);
    expect(input.id).toBe("selection");
    expect(input.min).toBe("09:00");
    expect(input.max).toBe("17:00");
    expect(input.step).toBe("1");
    expect(input.required).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(
      screen.getByRole("alert").id,
    );
    expect(input.parentElement?.textContent).toContain("From");
    expect(input.parentElement?.textContent).toContain("Local");
    expect(input.parentElement?.dataset.dnAppearance).toBe("outline");
    expect(input.parentElement?.dataset.dnEmphasis).toBe("secondary");
    expect(input.parentElement?.dataset.dnSize).toBe("lg");
    expect(
      new FormData(screen.getByRole<HTMLFormElement>("form")).get("selection"),
    ).toBe("09:30");
  });

  it("uses the caller's value and forwards disabled and read-only states", () => {
    const { rerender } = render(
      <TimePicker
        aria-label="Selection"
        value="09:30"
        onValueChange={vi.fn()}
        disabled
        readOnly
      />,
    );
    const input = screen.getByLabelText<HTMLInputElement>("Selection");
    expect(input.disabled).toBe(true);
    expect(input.readOnly).toBe(true);
    rerender(
      <TimePicker
        aria-label="Selection"
        value="10:45"
        onValueChange={vi.fn()}
      />,
    );
    expect(input.value).toBe("10:45");
  });
});
