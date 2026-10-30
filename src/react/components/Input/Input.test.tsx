import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "../../index";

describe("Input", () => {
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
  });
});
