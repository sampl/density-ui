import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover } from "../../index";

describe("Popover", () => {
  it.each([
    [undefined, null],
    [false, "false"],
  ] as const)(
    "applies %s padding to its popup",
    async (padding, expectedPadding) => {
      const user = userEvent.setup();

      render(
        <Popover
          trigger={<a href="#popover">Open popover</a>}
          title="Project details"
          subtitle="Last updated today"
          padding={padding}
        >
          Popover content
        </Popover>,
      );

      const trigger = screen.getByRole("button", { name: "Open popover" });
      expect(trigger.tagName).toBe("A");
      expect(trigger.querySelector("button")).toBeNull();
      expect(trigger.getAttribute("data-dn-clickable")).toBeNull();
      await user.click(trigger);

      expect(
        (await screen.findByText("Popover content"))
          .closest(".dn-base-ui-popover-popup")
          ?.getAttribute("data-dn-padding"),
      ).toBe(expectedPadding);
      expect(
        screen
          .getByText("Popover content")
          .closest(".dn-base-ui-popover-popup")
          ?.getAttribute("data-dn-border"),
      ).toBeNull();
      expect(
        screen
          .getByText("Popover content")
          .closest(".dn-base-ui-popover-popup")
          ?.getAttribute("data-dn-radius"),
      ).toBe("sm");
      expect(
        screen
          .getByText("Popover content")
          .closest(".dn-base-ui-popover-popup")
          ?.getAttribute("data-dn-shadow"),
      ).toBe("md");
      expect(
        screen
          .getByText("Project details")
          .closest(".dn-base-ui-heading")
          ?.getAttribute("data-dn-padding"),
      ).toBe("false");
      expect(
        screen
          .getByText("Last updated today")
          .closest(".dn-base-ui-heading-subtitle"),
      ).toBeTruthy();
    },
  );

  it("renders its close action as a rounded Button", async () => {
    const user = userEvent.setup();

    render(
      <Popover
        trigger={<button type="button">Open popover</button>}
        closeLabel="Close popover"
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    const closeButton = await screen.findByRole("button", {
      name: "Close popover",
    });
    expect(closeButton.classList.contains("dn-base-ui-popover-close")).toBe(
      true,
    );
    expect(closeButton.classList.contains("dn-base-ui-button")).toBe(true);
    expect(closeButton.getAttribute("data-dn-clickable")).toBe("");
    expect(closeButton.getAttribute("data-dn-emphasis")).toBe("ghost-primary");
    expect(closeButton.getAttribute("data-dn-radius")).toBe("sm");

    await user.click(closeButton);

    expect(screen.queryByText("Popover content")).toBeNull();
  });

  it("adds a Close x only when dismissable", async () => {
    const user = userEvent.setup();
    render(
      <Popover
        dismissable
        trigger={<button type="button">Open popover</button>}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    const dismiss = screen.getByRole("button", { name: "Close" });
    expect(dismiss.closest(".dn-base-ui-popover-popup")).toBeTruthy();
    expect(dismiss.closest(".dn-base-ui-heading")).toBeNull();
    await user.click(dismiss);
    expect(screen.queryByText("Popover content")).toBeNull();
  });
});
