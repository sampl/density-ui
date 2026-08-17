import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContextMenu } from "./index";

describe("ContextMenu", () => {
  it("uses ListItem rows inside an overlay popup by default", async () => {
    render(
      <ContextMenu
        trigger={<button type="button">Open context menu</button>}
        items={[
          { id: "rename", label: "Rename" },
          { id: "separator", type: "separator" },
          { id: "delete", label: "Delete", destructive: true, disabled: true },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Open context menu" });
    expect(trigger.querySelector("div")).toBeNull();
    expect(trigger.getAttribute("data-dn-presentation")).toBeNull();
    fireEvent.contextMenu(trigger);

    const menu = await screen.findByRole("menu");
    expect(menu.getAttribute("data-dn-presentation")).toBe("overlay");
    expect(menu.getAttribute("data-dn-padding")).toBe("sm");

    const rename = screen.getByRole("menuitem", { name: "Rename" });
    expect(rename.classList.contains("dn-base-ui-list-item")).toBe(true);
    expect(rename.classList.contains("dn-base-ui-context-menu-item")).toBe(
      true,
    );
    expect(rename.getAttribute("data-dn-presentation")).toBe("button");
    expect(rename.getAttribute("data-dn-emphasis")).toBe("ghost-primary");
    expect(rename.hasAttribute("data-dn-destructive")).toBe(false);
    expect(
      menu.querySelector(".dn-base-ui-context-menu-separator"),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("menuitem", { name: "Delete" })
        .getAttribute("aria-disabled"),
    ).toBe("true");
    expect(
      screen
        .getByRole("menuitem", { name: "Delete" })
        .getAttribute("data-dn-destructive"),
    ).toBe("");
  });

  it("calls item click handlers", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <ContextMenu
        trigger={<button type="button">Open context menu</button>}
        items={[{ id: "rename", label: "Rename", onClick }]}
      />,
    );

    fireEvent.contextMenu(
      screen.getByRole("button", { name: "Open context menu" }),
    );

    await user.click(await screen.findByRole("menuitem", { name: "Rename" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
