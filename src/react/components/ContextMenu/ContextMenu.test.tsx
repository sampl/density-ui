import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContextMenu } from "../../index";

describe("ContextMenu", () => {
  it("opens from a composed trigger that forwards Base UI props and ref", async () => {
    const ContextMenuTrigger = React.forwardRef<
      HTMLButtonElement,
      React.ComponentPropsWithoutRef<"button">
    >(function ContextMenuTrigger(props, ref) {
      return (
        <button {...props} ref={ref} type="button">
          Open context menu
        </button>
      );
    });

    render(
      <ContextMenu
        trigger={<ContextMenuTrigger />}
        items={[{ id: "rename", label: "Rename" }]}
      />,
    );

    fireEvent.contextMenu(
      screen.getByRole("button", { name: "Open context menu" }),
    );

    expect(await screen.findByRole("menu")).toBeTruthy();
  });

  it("uses ListItem rows inside an overlay popup by default", async () => {
    render(
      <ContextMenu
        trigger={<button type="button">Open context menu</button>}
        items={[
          { id: "rename", label: "Rename" },
          { id: "separator", type: "separator" },
          {
            id: "delete",
            label: "Delete",
            color: "destructive",
            disabled: true,
          },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Open context menu" });
    expect(trigger.querySelector("div")).toBeNull();
    expect(trigger.getAttribute("data-dn-clickable")).toBeNull();
    fireEvent.contextMenu(trigger);

    const menu = await screen.findByRole("menu");
    expect(menu.getAttribute("data-dn-padding")).toBeNull();

    const rename = screen.getByRole("menuitem", { name: "Rename" });
    expect(rename.classList.contains("dn-base-ui-list-item")).toBe(true);
    expect(rename.classList.contains("dn-base-ui-context-menu-item")).toBe(
      true,
    );
    expect(rename.hasAttribute("data-dn-clickable")).toBe(true);
    expect(rename.getAttribute("data-dn-emphasis")).toBe("ghost-primary");
    expect(rename.hasAttribute("data-dn-color")).toBe(false);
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
        .getAttribute("data-dn-color"),
    ).toBe("destructive");
    expect(
      screen
        .getByRole("menuitem", { name: "Delete" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("ghost-primary");
  });

  it("renders start and end slots at the parent size and highlights keyboard navigation", async () => {
    const user = userEvent.setup();

    render(
      <ContextMenu
        trigger={<button type="button">Open context menu</button>}
        size="sm"
        items={[
          {
            id: "rename",
            label: "Rename",
            childrenStart: <span aria-hidden="true">Start icon</span>,
            childrenEnd: <span aria-hidden="true">End icon</span>,
          },
        ]}
      />,
    );

    fireEvent.contextMenu(
      screen.getByRole("button", { name: "Open context menu" }),
    );
    const item = await screen.findByRole("menuitem", { name: "Rename" });

    expect(item.querySelector(".dn-base-ui-list-item-start")?.textContent).toBe(
      "Start icon",
    );
    expect(item.querySelector(".dn-base-ui-list-item-end")?.textContent).toBe(
      "End icon",
    );
    expect(item.getAttribute("data-dn-size")).toBe("sm");

    await user.keyboard("{ArrowDown}");
    expect(item.hasAttribute("data-highlighted")).toBe(true);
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
