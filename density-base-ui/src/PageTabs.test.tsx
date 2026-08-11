import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PageTabs } from "./index";

describe("PageTabs", () => {
  it("keeps PageTabs active state controlled and ignores disabled tabs", async () => {
      const onActiveIdChange = vi.fn();
      const user = userEvent.setup();

      render(
        <PageTabs
          activeId="draft"
          onActiveIdChange={onActiveIdChange}
          items={[
            { id: "draft", label: "Draft" },
            { id: "preview", label: "Preview" },
            { id: "locked", label: "Locked", disabled: true },
          ]}
        />,
      );

      const draft = screen.getByRole("tab", { name: "Draft" });
      const preview = screen.getByRole("tab", { name: "Preview" });
      const locked = screen.getByRole("tab", { name: "Locked" });
      expect(screen.getByRole("tablist")).toBeTruthy();
      expect(draft.getAttribute("aria-selected")).toBe("true");
      expect(draft.getAttribute("data-dn-active")).toBe("");
      expect(locked.hasAttribute("disabled")).toBe(true);

      await user.click(preview);
      await user.click(locked);

      expect(onActiveIdChange).toHaveBeenCalledWith("preview");
      expect(onActiveIdChange).toHaveBeenCalledTimes(1);
    });
});
