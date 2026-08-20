import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover } from "../index";

describe("Popover", () => {
  it.each([
    [undefined, "md"],
    ["none", "none"],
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
      expect(trigger.getAttribute("data-dn-presentation")).toBeNull();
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
          ?.getAttribute("data-dn-presentation"),
      ).toBe("overlay");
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
        screen.getByText("Project details").closest(".dn-base-ui-heading"),
      ).toBeTruthy();
      expect(
        screen
          .getByText("Last updated today")
          .closest(".dn-base-ui-heading-subtitle"),
      ).toBeTruthy();
    },
  );
});
