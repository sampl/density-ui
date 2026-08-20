import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tooltip } from "../index";

describe("Tooltip", () => {
  it("uses compact padding on the popup by default", async () => {
    const user = userEvent.setup();

    render(
      <Tooltip content="More information" trigger={<span>Details</span>} />,
    );

    const trigger = screen.getByText("Details");
    expect(trigger.tagName).toBe("SPAN");
    expect(trigger.getAttribute("class")).toBeNull();
    await user.hover(trigger);

    expect(
      (await screen.findByText("More information"))
        .closest("[data-dn-padding]")
        ?.getAttribute("data-dn-padding"),
    ).toBe("sm");
    expect(
      (await screen.findByText("More information"))
        .closest(".dn-base-ui-tooltip-popup")
        ?.getAttribute("data-dn-depth"),
    ).toBeNull();
  });

  it("uses the pill presentation on the popup by default", async () => {
    const user = userEvent.setup();

    render(
      <Tooltip content="More information" trigger={<span>Details</span>} />,
    );

    await user.hover(screen.getByText("Details"));

    expect(
      (await screen.findByText("More information"))
        .closest("[data-dn-presentation]")
        ?.getAttribute("data-dn-presentation"),
    ).toBe("pill");
  });
});
