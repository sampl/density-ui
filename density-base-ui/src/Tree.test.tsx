import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tree } from "./index";

describe("Tree", () => {
  it("renders Tree branches and respects active, disabled, and selectable rows", async () => {
      const onSelect = vi.fn();
      const onDisabledSelect = vi.fn();
      const user = userEvent.setup();

      render(
        <Tree
          items={[
            {
              id: "root",
              label: "Workspace",
              children: [
                { id: "active", label: "Active page", active: true, onSelect },
                {
                  id: "disabled",
                  label: "Disabled page",
                  disabled: true,
                  onSelect: onDisabledSelect,
                },
              ],
            },
          ]}
        />,
      );

      const branch = screen.getByRole("button", { name: "Workspace" });
      expect(branch.getAttribute("aria-expanded")).toBe("false");
      expect(branch.getAttribute("data-dn-presentation")).toBe("button");

      await user.click(branch);

      const activePage = await screen.findByRole("button", {
        name: "Active page",
      });
      const disabledPage = screen.getByRole("button", { name: "Disabled page" });
      expect(branch.getAttribute("aria-expanded")).toBe("true");
      expect(activePage.getAttribute("aria-current")).toBe("page");
      expect(activePage.getAttribute("data-selected")).toBe("");
      expect(activePage.getAttribute("data-dn-tree-level")).toBe("1");
      expect(disabledPage.hasAttribute("disabled")).toBe(true);

      await user.click(activePage);
      await user.click(disabledPage);

      expect(onSelect).toHaveBeenCalledTimes(1);
      expect(onDisabledSelect).not.toHaveBeenCalled();
    });
});
