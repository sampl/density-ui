import { readFileSync } from "node:fs";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import {
  Input,
  NumberInput,
  setDensityDebugMode,
  type InputProps,
  type TextareaProps,
  type ComboboxProps,
  type SelectProps,
  type ChatInputProps,
} from "../../index";

describe("Input", () => {
  it.each(["Input", "NumberInput"])(
    "colors %s leading and trailing icons only while debug mode is on",
    (component) => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        "src/react/shared/InputFrame.css",
        "utf8",
      );
      document.head.append(style);
      const slots = {
        childrenStart: <svg aria-label="Leading icon" />,
        childrenEnd: (
          <>
            <svg aria-label="Trailing icon" />
            <button style={{ color: "var(--dn-color-text)" }}>Clear</button>
          </>
        ),
      };

      try {
        const { container } = render(
          component === "Input" ? (
            <Input aria-label="Value" disabled {...slots} />
          ) : (
            <NumberInput
              aria-label="Value"
              disabled
              value={1}
              onValueChange={vi.fn()}
              {...slots}
            />
          ),
        );
        const elements = [
          ...container.querySelectorAll(".dn-base-ui-input-frame-slot"),
        ];
        const colors = () =>
          elements.map((element) => getComputedStyle(element).color);
        expect(elements).toHaveLength(2);
        expect(colors()).toEqual(
          elements.map(() => "var(--dn-color-text-step-down)"),
        );

        setDensityDebugMode(true);
        expect(colors()).toEqual(elements.map(() => "var(--dn-color-debug)"));
        expect(
          getComputedStyle(screen.getByRole("button", { name: "Clear" })).color,
        ).toBe("var(--dn-color-text)");

        setDensityDebugMode(false);
        expect(colors()).toEqual(
          elements.map(() => "var(--dn-color-text-step-down)"),
        );
      } finally {
        setDensityDebugMode(false);
        style.remove();
      }
    },
  );

  it("keeps editable space and preferred sizing beside trailing content", () => {
    render(
      <>
        <style>{readFileSync("src/react/shared/InputFrame.css", "utf8")}</style>
        <Input
          aria-label="Address"
          value="density"
          readOnly
          childrenEnd=".com"
        />
      </>,
    );

    const input = screen.getByRole("textbox", { name: "Address" });
    const style = getComputedStyle(input);
    expect(style.minWidth).toBe("2ch");
    expect(style.width).toBe("auto");
    expect(style.flexBasis).toBe("auto");
    expect(getComputedStyle(input.nextElementSibling!).flexShrink).toBe("0");
  });

  it("renders adornments alongside the editable control and keeps its field semantics", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();
    const onClear = vi.fn();
    render(
      <Input
        ref={ref}
        id="distance"
        label="Distance"
        errorMessage="Enter a distance"
        className="distance"
        childrenStart={<span>km</span>}
        childrenEnd={<button onClick={onClear}>Clear</button>}
      />,
    );

    const input = screen.getByRole("textbox", { name: "Distance" });
    expect(ref.current).toBe(input);
    expect(input.id).toBe("distance");
    expect(input.classList.contains("distance")).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.parentElement?.contains(screen.getByText("km"))).toBe(true);
    await user.click(screen.getByText("Distance"));
    expect(document.activeElement).toBe(input);
    const button = screen.getByRole("button", { name: "Clear" });
    await user.tab();
    expect(document.activeElement).toBe(button);
    await user.keyboard("{Enter}");
    expect(onClear).toHaveBeenCalledOnce();
  });

  it("retains the editable node and its value when a conditional slot empties", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Input aria-label="Search" childrenEnd={<span>Clear</span>} />,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Search",
    });
    await user.type(input, "Density");

    rerender(<Input aria-label="Search" childrenEnd={null} />);

    expect(screen.getByRole("textbox", { name: "Search" })).toBe(input);
    expect(document.activeElement).toBe(input);
    expect(input.value).toBe("Density");
  });

  it("keeps text-entry spacing intrinsic in the public APIs", () => {
    expectTypeOf<InputProps>().not.toHaveProperty("padding");
    expectTypeOf<TextareaProps>().not.toHaveProperty("padding");
    expectTypeOf<ComboboxProps>().not.toHaveProperty("padding");
    expectTypeOf<SelectProps>().not.toHaveProperty("padding");
    expectTypeOf<ChatInputProps>().not.toHaveProperty("padding");
  });

  it("keeps Input controlled by React values", async () => {
    const user = userEvent.setup();
    const onInputChange = vi.fn();

    render(
      <>
        <label htmlFor="density-name">Name</label>
        <Input
          id="density-name"
          value="Ada"
          onChange={onInputChange}
          size="lg"
        />
      </>,
    );

    const input = screen.getByRole("textbox", { name: "Name" });

    expect((input as HTMLInputElement).value).toBe("Ada");
    expect(input.className).toContain("dn-base-ui-input");
    expect(input.hasAttribute("data-dn-typable")).toBe(true);
    expect(input.getAttribute("data-dn-radius")).toBe("sm");
    expect(input.getAttribute("data-dn-size")).toBe("lg");

    await user.type(input, " Lovelace");

    expect(onInputChange).toHaveBeenCalled();
    expect((input as HTMLInputElement).value).toBe("Ada");
  });

  it("leaves its standard typable treatment unscoped unless emphasis is explicit", () => {
    const { rerender } = render(
      <Input aria-label="Standard input" value="" onChange={() => {}} />,
    );

    expect(
      screen
        .getByRole("textbox", { name: "Standard input" })
        .getAttribute("data-dn-emphasis"),
    ).toBeNull();

    rerender(
      <Input
        aria-label="Primary input"
        appearance="outline"
        emphasis="primary"
        value=""
        onChange={() => {}}
      />,
    );

    expect(
      screen
        .getByRole("textbox", { name: "Primary input" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("primary");
    expect(screen.getByRole("textbox").dataset.dnAppearance).toBe("outline");
  });

  it("places local appearance on the typable frame when the input has an add-on", () => {
    render(<Input aria-label="Price" appearance="ghost" childrenStart="$" />);

    const input = screen.getByRole("textbox", { name: "Price" });
    expect(input.dataset.dnAppearance).toBeUndefined();
    expect(
      input.closest("[data-dn-typable]")?.getAttribute("data-dn-appearance"),
    ).toBe("ghost");
  });
});
