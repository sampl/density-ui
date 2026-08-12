import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./index";

describe("Button", () => {
  it("renders Button with Density attributes and click behavior", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Button emphasis="primary" selected size="sm" onClick={onClick}>
        Save
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("data-dn-presentation")).toBe("button");
    expect(button.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(button.getAttribute("data-dn-size")).toBe("sm");
    expect(button.getAttribute("data-selected")).toBe("");

    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
