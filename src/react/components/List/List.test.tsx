import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../Button/Button";
import { List, type ListEntry } from "./List";

describe("List", () => {
  it("sets row padding and preserves individual overrides", () => {
    const { rerender } = render(
      <List
        padding="lg"
        items={[
          { id: "default", title: "Default" },
          { id: "flush", title: "Flush", padding: "none" },
          { id: "normal", title: "Normal", padding: "md" },
        ]}
      />,
    );
    expect(screen.getByRole("list").getAttribute("data-dn-padding")).toBe("lg");
    const rows = screen.getAllByRole("listitem");
    expect(rows.map((row) => row.getAttribute("data-dn-padding"))).toEqual([
      "lg",
      "none",
      "md",
    ]);
    rerender(<List items={[{ id: "default", title: "Default" }]} />);
    expect(screen.getByRole("list").getAttribute("data-dn-padding")).toBe("md");
  });

  it("renders ordered list semantics and preserves caller-owned current state", () => {
    render(
      <List
        ordered
        aria-label="Steps"
        items={[
          { id: "details", title: "Details", "aria-current": "step" },
          { id: "confirm", title: "Confirm", subtitle: "Final step" },
        ]}
      />,
    );

    expect(screen.getByRole("list", { name: "Steps" }).tagName).toBe("OL");
    const [details, confirm] = screen.getAllByRole("listitem");
    expect(details.getAttribute("aria-current")).toBe("step");
    expect(confirm.textContent).toBe("ConfirmFinal step");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("roves between enabled primary controls and remembers the Tab stop", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <>
        <button>Before</button>
        <List
          items={[
            {
              id: "first",
              kind: "action",
              title: "First",
              onClick,
              active: true,
              color: "destructive",
              "data-selected": "",
            },
            { id: "static", title: "Static" },
            {
              id: "disabled",
              kind: "action",
              title: "Disabled",
              disabled: true,
            },
            {
              id: "disabled-link",
              kind: "link",
              title: "Disabled link",
              href: "#disabled",
              disabled: true,
            },
            { id: "last", kind: "link", title: "Last", href: "#last" },
          ]}
        />
        <button>After</button>
      </>,
    );
    const first = screen.getByRole("button", { name: "First" });
    const last = screen.getByRole("link", { name: "Last" });
    const onLinkClick = vi.fn((event: Event) => event.preventDefault());
    last.addEventListener("click", onLinkClick);
    expect(last.getAttribute("href")).toBe("#last");
    expect(
      screen.getByRole("link", { name: "Disabled link" }).hasAttribute("href"),
    ).toBe(false);

    await user.tab();
    await user.tab();
    expect(document.activeElement).toBe(first);
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(document.activeElement).toBe(last);
    expect(first.hasAttribute("data-dn-active")).toBe(true);
    expect(first.getAttribute("data-dn-color")).toBe("destructive");
    expect(first.hasAttribute("data-selected")).toBe(true);
    expect(last.hasAttribute("data-selected")).toBe(false);
    expect(onClick).not.toHaveBeenCalled();

    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "After" }),
    );
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(last);
    await user.keyboard(" {Enter}");
    expect(onLinkClick).toHaveBeenCalledOnce();
    await user.keyboard("{ArrowUp}");
    expect(document.activeElement).toBe(first);
    await user.keyboard("{End}");
    expect(document.activeElement).toBe(last);
    await user.keyboard("{Home}{Enter} ");
    expect(document.activeElement).toBe(first);
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("keeps auxiliary controls in the normal tab order with their own keys", async () => {
    const user = userEvent.setup();
    render(
      <List
        items={[
          {
            id: "first",
            kind: "action",
            title: "First",
            auxiliaryContent: <input aria-label="Rename first" />,
          },
          {
            id: "passive",
            title: "Passive",
            childrenEnd: <Button hoverVisibility="hover">More options</Button>,
          },
          { id: "last", kind: "action", title: "Last" },
        ]}
      />,
    );
    const first = screen.getByRole("button", { name: "First" });
    const rename = screen.getByRole("textbox", { name: "Rename first" });

    await user.tab();
    expect(document.activeElement).toBe(first);
    await user.tab();
    expect(document.activeElement).toBe(rename);
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(rename);
    await user.tab();
    const moreOptions = screen.getByRole("button", { name: "More options" });
    expect(document.activeElement).toBe(moreOptions);
    expect(moreOptions.getAttribute("data-dn-reveal-target")).toBe("hover");
  });

  it("recovers focus after removal and disablement", async () => {
    const user = userEvent.setup();
    const first = { id: "first", kind: "action", title: "First" } as const;
    const second = { id: "second", kind: "action", title: "Second" } as const;
    const last = { id: "last", kind: "action", title: "Last" } as const;
    const { rerender } = render(<List items={[first, second, last]} />);

    await user.tab();
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Second" }),
    );

    rerender(<List items={[first, last]} />);
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Last" }),
    );
    rerender(<List items={[first, { ...last, disabled: true }]} />);
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "First" }),
    );
    rerender(<List items={[]} />);
    expect(document.activeElement).toBe(document.body);
  });

  it("does not steal focus when rows change after leaving the list", async () => {
    const user = userEvent.setup();
    const first = { id: "first", kind: "action", title: "First" } as const;
    const last = { id: "last", kind: "action", title: "Last" } as const;
    const withOutside = (items: ListEntry[]) => (
      <>
        <List items={items} />
        <button>Outside</button>
      </>
    );
    const { rerender } = render(withOutside([first, last]));
    const outside = screen.getByRole("button", { name: "Outside" });

    await user.tab();
    await user.tab();
    rerender(withOutside([last]));
    expect(document.activeElement).toBe(outside);
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Last" }),
    );
  });

  it("retains the same Tab stop when item order changes", () => {
    const first = { id: "first", kind: "action", title: "First" } as const;
    const last = { id: "last", kind: "action", title: "Last" } as const;
    const { rerender } = render(<List items={[first, last]} />);
    const lastButton = screen.getByRole("button", { name: "Last" });

    act(() => lastButton.focus());
    rerender(<List items={[last, first]} />);
    expect(lastButton.tabIndex).toBe(0);
    expect(screen.getByRole("button", { name: "First" }).tabIndex).toBe(-1);
  });
});
