import { createRef, useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { NumberInput } from "../../index";

function EditableNumber({
  onChange,
}: {
  onChange: (value: number | null) => void;
}) {
  const [value, setValue] = useState<number | null>(1.5);
  return (
    <NumberInput
      label="Width"
      value={value}
      min={1}
      max={2}
      step={0.25}
      onValueChange={(nextValue) => {
        onChange(nextValue);
        setValue(nextValue);
      }}
    />
  );
}

describe("NumberInput", () => {
  it("reports null for empty entry and numbers for decimal entry", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<EditableNumber onChange={onChange} />);
    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Width",
    });

    expect(input.value).toBe("1.5");
    await user.clear(input);
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(input.value).toBe("");
    await user.type(input, "1.75");
    expect(onChange).toHaveBeenLastCalledWith(1.75);
  });

  it("steps with arrow keys and respects the bounds", async () => {
    const user = userEvent.setup();
    render(<EditableNumber onChange={vi.fn()} />);
    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Width",
    });

    await user.click(input);
    await user.keyboard("{ArrowUp}");
    expect(input.value).toBe("1.75");
    await user.keyboard("{ArrowUp}{ArrowUp}");
    expect(input.value).toBe("2");
    await user.keyboard("{ArrowDown>5/}");
    expect(input.value).toBe("1");
  });

  it("keeps adornments outside the editable value and submits the number", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <form aria-label="Dimensions">
        <NumberInput
          ref={ref}
          id="width"
          name="width"
          label="Width"
          errorMessage="Check the width"
          value={1.5}
          onValueChange={vi.fn()}
          childrenStart={<span>W</span>}
          childrenEnd={<span>px</span>}
        />
      </form>,
    );

    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Width",
    });
    expect(ref.current).toBe(input);
    expect(input.id).toBe("width");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(
      screen.getByRole("alert").id,
    );
    expect(input.parentElement?.contains(screen.getByText("W"))).toBe(true);
    expect(input.parentElement?.contains(screen.getByText("px"))).toBe(true);
    expect(input.value).toBe("1.5");
    expect(
      new FormData(screen.getByRole<HTMLFormElement>("form")).get("width"),
    ).toBe("1.5");
    expect(screen.queryByRole("button")).toBeNull();
  });
});
