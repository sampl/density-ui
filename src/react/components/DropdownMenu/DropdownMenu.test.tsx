import * as React from "react";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../Button/Button";
import { DropdownMenu } from "./DropdownMenu";

// JSDOM cannot serialize a background shorthand alongside a var() image.
// Inspect the authored matching background and the independently computed image.
const backgroundDeclaration = (style: HTMLStyleElement, element: Element) =>
  Array.from(style.sheet!.cssRules)
    .filter(
      (rule): rule is CSSStyleRule =>
        rule instanceof CSSStyleRule && element.matches(rule.selectorText),
    )
    .map((rule) => rule.style.getPropertyValue("background"))
    .filter(Boolean)
    .at(-1);

describe("DropdownMenu", () => {
  it.each([
    ["DropdownMenu", "dn-base-ui-dropdown-menu-popup"],
    ["ContextMenu", "dn-base-ui-context-menu-popup"],
    ["Command", "dn-base-ui-dialog-popup dn-base-ui-command-popup"],
  ])("preserves Density depth backgrounds for %s", (component, className) => {
    const style = document.createElement("style");
    style.textContent = [
      readFileSync("src/core/styles/internal.css", "utf8"),
      readFileSync("src/react/components/Dialog/Dialog.css", "utf8"),
      readFileSync(
        `src/react/components/${component}/${component}.css`,
        "utf8",
      ),
    ].join("\n");
    document.head.append(style);
    try {
      const { container, rerender } = render(
        <div className={className} data-dn-depth="0" />,
      );
      expect(backgroundDeclaration(style, container.firstElementChild!)).toBe(
        "var(--dn-color-depth-current)",
      );
      expect(
        getComputedStyle(container.firstElementChild!).backgroundImage,
      ).toBe("var(--dn-effect-background-image, none)");
      expect(
        getComputedStyle(container.firstElementChild!).getPropertyValue(
          "--dn-color-depth-current",
        ),
      ).toBe("var(--dn-color-depth-0)");
      rerender(<div className={className} data-dn-depth="-2" />);
      expect(backgroundDeclaration(style, container.firstElementChild!)).toBe(
        "var(--dn-color-depth-current)",
      );
      expect(
        getComputedStyle(container.firstElementChild!).backgroundImage,
      ).toBe("var(--dn-effect-background-image, none)");
      expect(
        getComputedStyle(container.firstElementChild!).getPropertyValue(
          "--dn-color-depth-current",
        ),
      ).toBe("var(--dn-color-depth--2)");
    } finally {
      style.remove();
    }
  });

  it("retains the default Dialog surface when no depth is set", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Dialog/Dialog.css",
      "utf8",
    );
    document.head.append(style);
    try {
      const { container } = render(<div className="dn-base-ui-dialog-popup" />);
      expect(getComputedStyle(container.firstElementChild!).background).toBe(
        "var(--dn-color-surface)",
      );
    } finally {
      style.remove();
    }
  });

  it("composes a forwarded trigger and closes after an enabled action", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const Trigger = React.forwardRef<
      HTMLButtonElement,
      React.ComponentPropsWithoutRef<"button">
    >(function Trigger(props, ref) {
      return <button {...props} ref={ref} type="button" />;
    });
    render(
      <DropdownMenu
        trigger={<Trigger>Actions</Trigger>}
        items={[{ id: "rename", title: "Rename", onClick }]}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Actions" });
    expect(trigger.querySelector("button")).toBeNull();
    await user.click(trigger);
    await user.click(await screen.findByRole("menuitem", { name: "Rename" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("opens with the keyboard, skips disabled rows, and restores focus on Escape", async () => {
    const user = userEvent.setup();
    const disabledAction = vi.fn();
    render(
      <DropdownMenu
        trigger={<button type="button">Actions</button>}
        items={[
          {
            id: "disabled",
            title: "Disabled",
            disabled: true,
            onClick: disabledAction,
          },
          { id: "rename", title: "Rename" },
          { id: "delete", title: "Delete" },
        ]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Actions" });
    trigger.focus();
    await user.keyboard("{ArrowDown}");
    const rename = await screen.findByRole("menuitem", { name: "Rename" });
    await waitFor(() => expect(document.activeElement).toBe(rename));
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(
      screen.getByRole("menuitem", { name: "Delete" }),
    );
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(document.activeElement).toBe(trigger);
    expect(disabledAction).not.toHaveBeenCalled();
  });

  it("supports controlled open state and outside dismissal", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    function ControlledMenu() {
      const [open, setOpen] = React.useState(false);
      return (
        <DropdownMenu
          open={open}
          onOpenChange={(nextOpen, details) => {
            setOpen(nextOpen);
            onOpenChange(nextOpen, details);
          }}
          trigger={<button type="button">Actions</button>}
          items={[{ id: "rename", title: "Rename" }]}
        />
      );
    }
    render(<ControlledMenu />);
    await user.click(screen.getByRole("button", { name: "Actions" }));
    expect(await screen.findByRole("menu")).toBeTruthy();
    await user.click(document.body);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(onOpenChange.mock.calls.map(([open]) => open)).toEqual([
      true,
      false,
    ]);
  });

  it("renders trigger and row slots alongside disabled actions and separators", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <DropdownMenu
        trigger={
          <Button>
            <svg aria-hidden="true" data-testid="trigger-icon" />
            Actions
          </Button>
        }
        size="lg"
        depth={2}
        padding={false}
        side="top"
        align="end"
        items={[
          {
            id: "delete",
            title: "Delete",
            childrenStart: <svg data-testid="leading-icon" />,
            childrenEnd: <span>Backspace</span>,
            color: "destructive",
            disabled: true,
            onClick,
          },
          { id: "divider", type: "separator" },
        ]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Actions" });
    expect(trigger.contains(screen.getByTestId("trigger-icon"))).toBe(true);
    await user.click(trigger);
    const menu = await screen.findByRole("menu");
    expect(menu.getAttribute("data-dn-size")).toBe("lg");
    expect(menu.getAttribute("data-dn-depth")).toBe("2");
    expect(menu.getAttribute("data-dn-padding")).toBe("false");
    expect(menu.getAttribute("data-side")).toBe("top");
    expect(menu.getAttribute("data-align")).toBe("end");
    const row = screen.getByRole("menuitem", { name: "Delete Backspace" });
    expect(row.getAttribute("data-dn-size")).toBe("lg");
    expect(row.getAttribute("data-dn-color")).toBe("destructive");
    expect(row.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(row.dataset.dnAppearance).toBe("ghost");
    expect(row.dataset.dnClickable).toBe("semantic-ghost");
    expect(row.getAttribute("aria-disabled")).toBe("true");
    expect(
      screen.getByTestId("leading-icon").closest(".dn-base-ui-list-item-start"),
    ).toBeTruthy();
    expect(
      screen.getByText("Backspace").closest(".dn-base-ui-list-item-end"),
    ).toBeTruthy();
    expect(screen.getByRole("separator")).toBeTruthy();
    await user.click(row);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("keeps link navigation attributes on the single menu row", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu
        trigger={<button type="button">Actions</button>}
        items={[
          {
            type: "link",
            id: "docs",
            title: "Documentation",
            href: "#docs",
            target: "_blank",
            rel: "noreferrer",
          },
        ]}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Actions" }));
    const link = await screen.findByRole("menuitem", { name: "Documentation" });
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href")).toBe("#docs");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noreferrer");
    expect(link.querySelector("button, a")).toBeNull();
    await user.click(link);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("opens a submenu with keyboard navigation and inherits its parent presentation", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <DropdownMenu
        trigger={<button type="button">Actions</button>}
        size="sm"
        depth={-1}
        padding={false}
        items={[
          {
            type: "submenu",
            id: "share",
            title: "Share",
            childrenEnd: <span>More</span>,
            items: [{ id: "copy", title: "Copy link", onClick }],
          },
        ]}
      />,
    );
    screen.getByRole("button", { name: "Actions" }).focus();
    await user.keyboard("{ArrowDown}");
    await screen.findByRole("menuitem", { name: "Share More" });
    await user.keyboard("{ArrowRight}");
    const child = await screen.findByRole("menuitem", { name: "Copy link" });
    const submenu = child.closest('[role="menu"]')!;
    expect(submenu.getAttribute("data-dn-size")).toBe("sm");
    expect(submenu.getAttribute("data-dn-depth")).toBe("-1");
    expect(submenu.getAttribute("data-dn-padding")).toBe("false");
    expect(screen.getByText("More")).toBeTruthy();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("uses textValue for typeahead independently of slot content", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu
        trigger={<button type="button">Actions</button>}
        items={[
          { id: "rename", title: "Rename" },
          {
            id: "settings",
            title: <span>Preferences</span>,
            textValue: "Settings",
            childrenStart: <span>Icon</span>,
          },
        ]}
      />,
    );
    screen.getByRole("button", { name: "Actions" }).focus();
    await user.keyboard("{ArrowDown}");
    await screen.findByRole("menu");
    await user.keyboard("s");
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole("menuitem", { name: "Icon Preferences" }),
      ),
    );
  });

  it("returns focus through recursive submenus with Escape and the arrow keys", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu
        trigger={<button type="button">Actions</button>}
        items={[
          {
            type: "submenu",
            id: "share",
            title: "Share",
            items: [
              {
                type: "submenu",
                id: "export",
                title: "Export",
                items: [{ id: "download", title: "Download" }],
              },
            ],
          },
        ]}
      />,
    );
    screen.getByRole("button", { name: "Actions" }).focus();
    await user.keyboard("{ArrowDown}");
    const share = await screen.findByRole("menuitem", { name: "Share" });
    await user.keyboard("{ArrowRight}");
    const exportItem = await screen.findByRole("menuitem", { name: "Export" });
    await user.keyboard("{ArrowRight}");
    const download = await screen.findByRole("menuitem", { name: "Download" });
    await waitFor(() => expect(document.activeElement).toBe(download));
    await user.keyboard("{Escape}");
    await waitFor(() => expect(document.activeElement).toBe(exportItem));
    expect(screen.queryByRole("menuitem", { name: "Download" })).toBeNull();
    await user.keyboard("{ArrowLeft}");
    await waitFor(() => expect(document.activeElement).toBe(share));
    expect(screen.queryByRole("menuitem", { name: "Export" })).toBeNull();
  });
});
