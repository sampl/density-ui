import { createRef, useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ColorPicker } from "../../index";

describe("ColorPicker", () => {
  function EditableColor({ onChange }: { onChange: (value: string) => void }) {
    const [value, setValue] = useState("#336699");
    return (
      <ColorPicker
        label="Brand color"
        name="color"
        value={value}
        onValueChange={(next) => {
          onChange(next);
          setValue(next);
        }}
      />
    );
  }

  it("normalizes shorthand and full hex while retaining the typed draft", () => {
    const onChange = vi.fn();
    render(<EditableColor onChange={onChange} />);
    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Brand color",
    });
    fireEvent.change(input, { target: { value: "#AbC" } });
    expect(onChange).toHaveBeenLastCalledWith("#aabbcc");
    expect(input.value).toBe("#AbC");
    fireEvent.change(input, { target: { value: "#AbCd" } });
    expect(onChange).toHaveBeenCalledOnce();
    expect(input.value).toBe("#AbCd");
    fireEvent.change(input, { target: { value: "#AbCdEf" } });
    expect(onChange).toHaveBeenLastCalledWith("#abcdef");
    fireEvent.blur(input);
    expect(input.value).toBe("#abcdef");
  });

  it("restores the last valid color on blur and synchronizes swatch selection", () => {
    const onChange = vi.fn();
    render(<EditableColor onChange={onChange} />);
    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Brand color",
    });
    const swatch = screen.getByLabelText<HTMLInputElement>(
      "Choose color for Brand color",
    );
    for (const value of ["#12", "red", "rgb(0 0 0)", "#12345678", ""]) {
      fireEvent.change(input, { target: { value } });
      expect(input.value).toBe(value);
      fireEvent.blur(input);
      expect(input.value).toBe("#336699");
    }
    expect(onChange).not.toHaveBeenCalled();
    expect(swatch.type).toBe("color");
    fireEvent.change(swatch, { target: { value: "#102030" } });
    expect(onChange).toHaveBeenLastCalledWith("#102030");
    expect(input.value).toBe("#102030");
  });

  it("submits one canonical value and preserves field semantics and refs", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <form aria-label="Settings">
        <ColorPicker
          ref={ref}
          id="brand"
          label="Brand color"
          value="#ABC"
          onValueChange={vi.fn()}
          name="color"
          errorMessage="Check the color"
          required
          childrenEnd="Hex"
        />
      </form>,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Brand color",
    });
    expect(ref.current).toBe(input);
    expect(input.required).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(
      screen.getByRole("alert").id,
    );
    expect(
      new FormData(screen.getByRole<HTMLFormElement>("form")).getAll("color"),
    ).toEqual(["#aabbcc"]);
    expect(input.parentElement?.textContent).toContain("Hex");
  });

  it("replaces a draft when the caller changes the color and disables both entry points", () => {
    const { rerender } = render(
      <ColorPicker
        aria-label="Color"
        value="#336699"
        onValueChange={vi.fn()}
      />,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Color",
    });
    fireEvent.change(input, { target: { value: "#12" } });
    rerender(
      <ColorPicker
        aria-label="Color"
        value="#aabbcc"
        onValueChange={vi.fn()}
        readOnly
      />,
    );
    expect(input.value).toBe("#aabbcc");
    expect(input.readOnly).toBe(true);
    expect(
      screen.getByLabelText<HTMLInputElement>("Choose color for Color")
        .disabled,
    ).toBe(true);
    rerender(
      <ColorPicker
        aria-label="Color"
        value="#aabbcc"
        onValueChange={vi.fn()}
        disabled
      />,
    );
    expect(input.disabled).toBe(true);
    expect(
      screen.getByLabelText<HTMLInputElement>("Choose color for Color")
        .disabled,
    ).toBe(true);
  });
});
