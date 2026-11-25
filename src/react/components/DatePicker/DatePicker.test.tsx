import { createRef, useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DatePicker } from "../../index";

describe("DatePicker", () => {
  it("reports native string values and an empty string when cleared", () => {
    const onValueChange = vi.fn();
    function Example() {
      const [value, setValue] = useState("2026-11-25");
      return (
        <DatePicker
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
    expect(input.type).toBe("date");
    expect(input.value).toBe("2026-11-25");
    fireEvent.change(input, { target: { value: "2026-11-26" } });
    expect(onValueChange).toHaveBeenLastCalledWith("2026-11-26");
    expect(input.value).toBe("2026-11-26");
    fireEvent.change(input, { target: { value: "" } });
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(input.value).toBe("");
  });

  it("preserves field semantics, native constraints, form values, and the input ref", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <form aria-label="Settings">
        <DatePicker
          ref={ref}
          id="selection"
          label="Selection"
          name="selection"
          value="2026-11-25"
          onValueChange={vi.fn()}
          min="2026-11-01"
          max="2026-11-30"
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
    expect(input.min).toBe("2026-11-01");
    expect(input.max).toBe("2026-11-30");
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
    ).toBe("2026-11-25");
  });

  it("uses the caller's value and forwards disabled and read-only states", () => {
    const { rerender } = render(
      <DatePicker
        aria-label="Selection"
        value="2026-11-25"
        onValueChange={vi.fn()}
        disabled
        readOnly
      />,
    );
    const input = screen.getByLabelText<HTMLInputElement>("Selection");
    expect(input.disabled).toBe(true);
    expect(input.readOnly).toBe(true);
    rerender(
      <DatePicker
        aria-label="Selection"
        value="2026-11-26"
        onValueChange={vi.fn()}
      />,
    );
    expect(input.value).toBe("2026-11-26");
  });
});
