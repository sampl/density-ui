import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { List } from "./List";
import { Select } from "../Select/Select";
import { Combobox } from "../Combobox/Combobox";
import { DropdownMenu } from "../DropdownMenu/DropdownMenu";
import { ContextMenu } from "../ContextMenu/ContextMenu";
import { Command } from "../Command/Command";

const assertPair = (row: HTMLElement, orientation: string) => {
  const pair = row.querySelector("[data-dn-title-pair]");
  expect(pair?.getAttribute("data-dn-orientation")).toBe(orientation);
  expect(pair?.querySelector("[data-dn-title-pair-title]")?.textContent).toBe(
    "Email",
  );
  expect(
    pair?.querySelector("[data-dn-title-pair-subtitle]")?.textContent,
  ).toBe("Weekly updates");
  expect(row.hasAttribute("textOrientation")).toBe(false);
};

describe.each(["vertical", "horizontal"] as const)(
  "%s item title pairs",
  (textOrientation) => {
    it("applies List orientation to static and actionable rows", () => {
      render(
        <List
          textOrientation={textOrientation}
          items={[
            { id: "email", title: "Email", subtitle: "Weekly updates" },
            {
              id: "action",
              kind: "action",
              title: "Email",
              subtitle: "Weekly updates",
            },
          ]}
        />,
      );
      for (const row of document.querySelectorAll<HTMLElement>(
        ".dn-base-ui-list-item",
      )) {
        assertPair(row, textOrientation);
      }
    });

    it("keeps Select subtitles in popup options and out of the closed value", async () => {
      const user = userEvent.setup();
      render(
        <Select
          aria-label="Channel"
          textOrientation={textOrientation}
          value="email"
          items={[
            { value: "email", title: "Email", subtitle: "Weekly updates" },
          ]}
        />,
      );
      const trigger = screen.getByRole("combobox", { name: "Channel" });
      expect(within(trigger).getByText("Email")).toBeTruthy();
      expect(within(trigger).queryByText("Weekly updates")).toBeNull();
      await user.click(trigger);
      assertPair(
        await screen.findByRole("option", { name: "Email Weekly updates" }),
        textOrientation,
      );
      expect(trigger.querySelector("[data-dn-title-pair]")).toBeNull();
    });

    it("filters Combobox by title while preserving original item values", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const item = {
        value: "email",
        title: "Email",
        subtitle: "Weekly updates",
      };
      render(
        <Combobox
          textOrientation={textOrientation}
          items={[item]}
          onValueChange={onValueChange}
        />,
      );
      await user.type(screen.getByRole("combobox"), "Email");
      const row = await screen.findByRole("option", {
        name: "Email Weekly updates",
      });
      assertPair(row, textOrientation);
      await user.click(row);
      expect(onValueChange).toHaveBeenCalledWith(item, expect.anything());
      expect((screen.getByRole("combobox") as HTMLInputElement).value).toBe(
        "Email",
      );
    });

    it("leaves the DropdownMenu trigger unchanged", async () => {
      const user = userEvent.setup();
      render(
        <DropdownMenu
          textOrientation={textOrientation}
          trigger={<button>Open menu</button>}
          items={[{ id: "email", title: "Email", subtitle: "Weekly updates" }]}
        />,
      );
      const trigger = screen.getByRole("button", { name: "Open menu" });
      expect(trigger.querySelector("[data-dn-title-pair]")).toBeNull();
      await user.click(trigger);
      assertPair(
        await screen.findByRole("menuitem", { name: "Email Weekly updates" }),
        textOrientation,
      );
    });

    it("leaves the ContextMenu trigger unchanged", async () => {
      render(
        <ContextMenu
          textOrientation={textOrientation}
          trigger={<button>Open context menu</button>}
          items={[{ id: "email", title: "Email", subtitle: "Weekly updates" }]}
        />,
      );
      const trigger = screen.getByRole("button", { name: "Open context menu" });
      expect(trigger.querySelector("[data-dn-title-pair]")).toBeNull();
      fireEvent.contextMenu(trigger);
      assertPair(
        await screen.findByRole("menuitem", { name: "Email Weekly updates" }),
        textOrientation,
      );
    });

    it("uses Command pairs while searching only titles and keywords", async () => {
      const props = {
        open: true,
        onOpenChange: vi.fn(),
        onInputValueChange: vi.fn(),
        textOrientation,
        items: [
          {
            id: "channel",
            label: "Channels",
            items: [
              {
                id: "email",
                title: "Email",
                subtitle: "Weekly updates",
                keywords: ["send"],
                onSelect: vi.fn(),
              },
            ],
          },
        ],
      };
      const { rerender } = render(<Command {...props} inputValue="send" />);
      assertPair(
        await screen.findByRole("option", { name: "Email Weekly updates" }),
        textOrientation,
      );
      rerender(<Command {...props} inputValue="weekly" />);
      expect(screen.queryByRole("option")).toBeNull();
    });
  },
);
