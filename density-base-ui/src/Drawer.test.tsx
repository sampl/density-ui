import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Drawer } from "./index";

describe("Drawer", () => {
  it("keeps swipe dismissal on its handle", async () => {
    const user = userEvent.setup();

    render(<Drawer trigger="Open drawer">Drawer content</Drawer>);

    await user.click(screen.getByRole("button", { name: "Open drawer" }));

    const popup = (await screen.findByText("Drawer content")).closest(
      ".dn-base-ui-drawer-popup",
    );
    expect(popup?.querySelector(".dn-base-ui-drawer-handle")).not.toBeNull();
    expect(
      screen
        .getByText("Drawer content")
        .closest(".dn-base-ui-drawer-content")
        ?.hasAttribute("data-base-ui-swipe-ignore"),
    ).toBe(true);
  });

  it("groups its title and description in the shared overlay heading", async () => {
    const user = userEvent.setup();

    render(
      <Drawer
        trigger="Open drawer"
        title="Project details"
        description="Recent workspace activity"
      >
        Drawer content
      </Drawer>,
    );

    await user.click(screen.getByRole("button", { name: "Open drawer" }));

    const title = await screen.findByText("Project details");
    const description = screen.getByText("Recent workspace activity");
    const heading = title.parentElement;
    expect(heading?.className).toBe("dn-base-ui-overlay-heading");
    expect(heading?.getAttribute("data-dn-padding")).toBe("md");
    expect(heading?.contains(description)).toBe(true);
    expect(description.className).toBe(
      "dn-base-ui-overlay-heading-description",
    );
  });

  it.each([
    [undefined, "xl"],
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
