import * as React from "react";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, Command, type CommandGroup } from "../../index";

const commandItems: CommandGroup[] = [
  {
    id: "navigation",
    label: "Navigation",
    items: [
      {
        id: "search",
        title: "Search docs",
        keywords: ["find"],
        onSelect: vi.fn(),
      },
      { id: "settings", title: "Settings", disabled: true, onSelect: vi.fn() },
    ],
  },
  {
    id: "actions",
    label: "Actions",
    items: [
      { id: "new", title: "Create project", shortcut: "⌘N", onSelect: vi.fn() },
    ],
  },
];

describe("Command", () => {
  it.each([undefined, "none", "sm", "md", "lg"] as const)(
    "matches Dialog outer padding with %s padding while retaining row alignment",
    async (padding) => {
      const style = document.createElement("style");
      style.textContent =
        readFileSync("src/react/components/Dialog/Dialog.css", "utf8") +
        readFileSync("src/react/components/Command/Command.css", "utf8");
      document.head.append(style);
      try {
        render(
          <Command
            items={commandItems}
            open
            onOpenChange={() => {}}
            inputValue=""
            onInputValueChange={() => {}}
            padding={padding}
          />,
        );
        const popup = await screen.findByRole("dialog");
        expect(getComputedStyle(popup).padding).toBe(
          "calc(var(--dn-padding-6) * var(--dn-padding-scale))",
        );
        expect(popup.getAttribute("data-dn-padding")).toBe(padding ?? "md");
        expect(
          screen
            .getByRole("option", { name: "Search docs" })
            .getAttribute("data-dn-padding"),
        ).toBe(padding ?? "md");
      } finally {
        style.remove();
      }
    },
  );
  it("shows a viewport backdrop by default and can hide it", async () => {
    const props = {
      items: commandItems,
      open: true,
      onOpenChange: () => {},
      inputValue: "",
      onInputValueChange: () => {},
    };
    const { rerender } = render(<Command {...props} />);
    await screen.findByRole("dialog");
    expect(document.querySelector(".dn-base-ui-command-backdrop")).toBeTruthy();
    rerender(<Command {...props} backdrop={false} />);
    expect(document.querySelector(".dn-base-ui-command-backdrop")).toBeNull();
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(
      readFileSync("src/react/components/Command/Command.css", "utf8"),
    ).toMatch(
      /\.dn-base-ui-command-backdrop\s*\{[^}]*position: fixed;[^}]*inset: 0;/s,
    );
  });
  it("loads its component stylesheet through the public package entrypoint", () => {
    const packageEntrypoint = readFileSync("./src/react/index.ts", "utf8");
    const commandSource = readFileSync(
      "./src/react/components/Command/Command.tsx",
      "utf8",
    );

    expect(packageEntrypoint).toContain(
      'import "./components/Command/Command.css"',
    );
    expect(commandSource).toContain('import "../Dialog/Dialog.css"');
    expect(commandSource).toContain('import "./Command.css"');
  });

  it("keeps native button semantics when a Density Button is its trigger", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    try {
      render(
        <Command
          trigger={<Button>Open command palette</Button>}
          items={commandItems}
          open={false}
          onOpenChange={() => {}}
          inputValue=""
          onInputValueChange={() => {}}
        />,
      );

      expect(consoleError).not.toHaveBeenCalledWith(
        expect.stringContaining("nativeButton` prop is false"),
      );
    } finally {
      consoleError.mockRestore();
    }
  });

  it("renders grouped options in a controlled palette", async () => {
    render(
      <Command
        items={commandItems}
        open
        onOpenChange={() => {}}
        inputValue=""
        onInputValueChange={() => {}}
      />,
    );

    const dialog = await screen.findByRole("dialog", {
      name: "Command palette",
    });
    expect(dialog.classList.contains("dn-base-ui-dialog-popup")).toBe(true);
    expect(dialog.classList.contains("dn-base-ui-command-popup")).toBe(true);
    expect(dialog.getAttribute("data-dn-shadow")).toBe("3xl");
    expect(dialog.getAttribute("data-dn-gap")).toBe("3xl");
    const input = screen.getByRole("combobox");
    expect(input.getAttribute("placeholder")).toBe("Type a command or search…");
    expect(input.getAttribute("data-dn-appearance")).toBe("filled");
    expect(input.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(screen.getByText("Navigation")).toBeTruthy();
    expect(screen.getByText("Actions")).toBeTruthy();
    const searchDocs = screen.getByRole("option", { name: "Search docs" });
    expect(searchDocs.classList.contains("dn-base-ui-list-item")).toBe(true);
    expect(searchDocs.classList.contains("dn-base-ui-command-item")).toBe(true);
    expect(
      screen
        .getByRole("option", { name: "Create project ⌘N" })
        .getAttribute("data-dn-clickable"),
    ).toBe("semantic-ghost");
  });

  it("supports start/end slots while preserving aliases and explicit null overrides", async () => {
    render(
      <Command
        items={[
          {
            id: "actions",
            items: [
              {
                id: "slots",
                title: "Slots",
                childrenStart: "Start slot",
                childrenEnd: "End slot",
                icon: "Old icon",
                shortcut: "Old shortcut",
                onSelect: vi.fn(),
              },
              {
                id: "aliases",
                title: "Aliases",
                icon: "Alias icon",
                shortcut: "Alias shortcut",
                onSelect: vi.fn(),
              },
              {
                id: "suppressed",
                title: "Suppressed",
                childrenStart: null,
                childrenEnd: null,
                icon: "Hidden icon",
                shortcut: "Hidden shortcut",
                onSelect: vi.fn(),
              },
            ],
          },
        ]}
        open
        size="sm"
        onOpenChange={() => {}}
        inputValue=""
        onInputValueChange={() => {}}
      />,
    );

    const slots = await screen.findByRole("option", {
      name: "Start slot Slots End slot",
    });
    expect(slots.getAttribute("data-dn-size")).toBe("sm");
    expect(screen.queryByText("Old icon")).toBeNull();
    expect(screen.queryByText("Old shortcut")).toBeNull();
    expect(
      screen.getByRole("option", { name: "Alias icon Aliases Alias shortcut" }),
    ).toBeTruthy();
    const suppressed = screen.getByRole("option", { name: "Suppressed" });
    expect(suppressed.querySelector(".dn-base-ui-list-item-start")).toBeNull();
    expect(suppressed.querySelector(".dn-base-ui-list-item-end")).toBeNull();
    expect(screen.queryByText("Hidden icon")).toBeNull();
    expect(screen.queryByText("Hidden shortcut")).toBeNull();
  });

  it("uses a fixed upper viewport anchor with a bounded scrolling result list", () => {
    const commandStyles = readFileSync(
      "./src/react/components/Command/Command.css",
      "utf8",
    );

    expect(commandStyles).toMatch(
      /\.dn-base-ui-dialog-popup\.dn-base-ui-command-popup\s*\{[^}]*max-height:\s*min\(32rem, calc\(80vh - 1rem\)\);[^}]*top:\s*20vh;[^}]*transform:\s*translateX\(-50%\);/s,
    );
    expect(commandStyles).toMatch(
      /\.dn-base-ui-dialog-popup\.dn-base-ui-command-popup\s*\{[^}]*gap:\s*var\(--dn-layout-gap\);/,
    );
    expect(commandStyles).toMatch(
      /\.dn-base-ui-command-list\s*\{[^}]*min-height:\s*0;[^}]*overflow-y:\s*auto;/s,
    );
    expect(commandStyles).toMatch(
      /\.dn-base-ui-command-item\[data-dn-clickable\]\[data-highlighted\]\s*\{[^}]*--dn-clickable-background:\s*var\(--dn-clickable-hover-background\);[^}]*--dn-clickable-border:\s*var\(--dn-clickable-hover-border\);[^}]*--dn-clickable-foreground:\s*var\(--dn-clickable-hover-foreground\);/s,
    );
  });

  it("filters labels and keywords, hides empty groups, and renders the empty label", () => {
    const { rerender } = render(
      <Command
        items={commandItems}
        open
        onOpenChange={() => {}}
        inputValue="find"
        onInputValueChange={() => {}}
      />,
    );

    expect(screen.getByRole("option", { name: "Search docs" })).toBeTruthy();
    expect(screen.queryByText("Actions")).toBeNull();

    rerender(
      <Command
        items={commandItems}
        open
        onOpenChange={() => {}}
        inputValue="missing"
        onInputValueChange={() => {}}
        emptyLabel="Nothing available"
      />,
    );

    expect(screen.getByRole("status").textContent).toContain(
      "Nothing available",
    );
  });

  it("reports input changes and closes before it runs an enabled command", async () => {
    const onOpenChange = vi.fn();
    const onInputValueChange = vi.fn();
    const onSelect = vi.fn();
    const user = userEvent.setup();

    const CommandHarness = () => {
      const [inputValue, setInputValue] = React.useState("");

      return (
        <Command
          items={[
            {
              id: "actions",
              items: [{ id: "new", title: "Create project", onSelect }],
            },
          ]}
          open
          onOpenChange={onOpenChange}
          inputValue={inputValue}
          onInputValueChange={(value) => {
            setInputValue(value);
            onInputValueChange(value);
          }}
        />
      );
    };

    render(<CommandHarness />);

    await user.type(screen.getByRole("combobox"), "create");
    expect(onInputValueChange).toHaveBeenLastCalledWith("create");

    await user.keyboard("{ArrowDown}");
    expect(
      screen
        .getByRole("option", { name: "Create project" })
        .hasAttribute("data-highlighted"),
    ).toBe(true);

    await user.keyboard("{Enter}");

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onOpenChange.mock.invocationCallOrder[0]).toBeLessThan(
      onSelect.mock.invocationCallOrder[0],
    );
  });

  it("does not run disabled commands", async () => {
    const onOpenChange = vi.fn();
    const onSelect = vi.fn();
    const user = userEvent.setup();

    render(
      <Command
        items={[
          {
            id: "actions",
            items: [
              { id: "disabled", title: "Disabled", disabled: true, onSelect },
            ],
          },
        ]}
        open
        onOpenChange={onOpenChange}
        inputValue=""
        onInputValueChange={() => {}}
      />,
    );

    await user.click(screen.getByRole("option", { name: "Disabled" }));

    expect(onOpenChange).not.toHaveBeenCalled();
    expect(onSelect).not.toHaveBeenCalled();
  });
});
