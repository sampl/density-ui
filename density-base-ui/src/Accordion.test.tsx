import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "./index";

describe("Accordion", () => {
  it("expands Accordion items through ListItem-backed triggers", async () => {
    const user = userEvent.setup();

    render(
      <Accordion
        items={[
          {
            id: "usage",
            label: "Usage",
            content: "Usage panel",
          },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Usage" });
    expect(trigger.getAttribute("data-dn-presentation")).toBe("button");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(
      screen
        .getByText("Usage panel")
        .closest('[data-dn-presentation="panel"]'),
    ).toBeTruthy();
  });
});
