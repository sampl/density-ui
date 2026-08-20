import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "../index";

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
    expect(input.getAttribute("data-dn-presentation")).toBe("input");
    expect(input.getAttribute("data-dn-radius")).toBe("sm");
    expect(input.getAttribute("data-dn-size")).toBe("lg");

    await user.type(input, " Lovelace");

    expect(onInputChange).toHaveBeenCalled();
    expect((input as HTMLInputElement).value).toBe("Ada");
  });
});
