import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Drawer } from "./index";

describe("Drawer", () => {
  it.each([
    [undefined, "md"],
    ["none", "none"],
  ] as const)(
    "applies %s padding to its popup",
    async (padding, expectedPadding) => {
      const user = userEvent.setup();

      render(
        <Drawer trigger="Open drawer" title="Project details" padding={padding}>
          Drawer content
        </Drawer>,
      );

      await user.click(screen.getByRole("button", { name: "Open drawer" }));

      expect(
        (await screen.findByText("Drawer content"))
          .closest(".dn-base-ui-drawer-popup")
          ?.getAttribute("data-dn-padding"),
      ).toBe(expectedPadding);
      expect(
        screen
          .getByText("Drawer content")
          .closest(".dn-base-ui-drawer-popup")
          ?.getAttribute("data-dn-presentation"),
      ).toBe("overlay");
      expect(
        screen
          .getByText("Drawer content")
          .closest(".dn-base-ui-drawer-content")
          ?.classList.contains("dn-base-ui-drawer-content"),
      ).toBe(true);
    },
  );
});
