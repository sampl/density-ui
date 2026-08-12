import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tooltip } from "./index";

describe("Tooltip", () => {
  it("uses compact padding on the popup by default", async () => {
    const user = userEvent.setup();

    render(
      <Tooltip content="More information">
        <span>Details</span>
      </Tooltip>,
    );

    await user.hover(screen.getByRole("button", { name: "Details" }));

    expect(
      (await screen.findByText("More information"))
        .closest("[data-dn-padding]")
        ?.getAttribute("data-dn-padding"),
    ).toBe("sm");
  });

  it("uses the pill presentation on the popup by default", async () => {
    const user = userEvent.setup();

    render(
      <Tooltip content="More information">
        <span>Details</span>
      </Tooltip>,
    );

    await user.hover(screen.getByRole("button", { name: "Details" }));

    expect(
      (await screen.findByText("More information"))
        .closest("[data-dn-presentation]")
        ?.getAttribute("data-dn-presentation"),
    ).toBe("pill");
  });

  it("resets native trigger button styling", () => {
    render(
      <Tooltip content="More information">
        <span>Details</span>
      </Tooltip>,
    );

    expect(
      screen
        .getByRole("button", { name: "Details" })
        .classList.contains("dn-base-ui-tooltip-trigger"),
    ).toBe(true);
  });
});
