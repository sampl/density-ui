import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover } from "./index";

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
          trigger="Open popover"
          title="Project details"
          padding={padding}
        >
          Popover content
        </Popover>,
      );

      await user.click(screen.getByRole("button", { name: "Open popover" }));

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
    },
  );
});
