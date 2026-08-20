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
    const tablist = screen.getByRole("tablist");
    expect(tablist).toBeTruthy();
    expect(tablist.getAttribute("data-dn-depth")).toBeNull();
    expect(tablist.getAttribute("data-dn-size")).toBe("md");
    expect(tablist.className).toBe("dn-base-ui-page-tabs");
    expect(tablist.style.marginBottom).toBe("");
    expect(draft.getAttribute("data-dn-depth")).toBe("1");
    expect(draft.getAttribute("data-dn-presentation")).toBe("physical-tab");
    expect(draft.className).toBe("dn-base-ui-page-tabs-tab");
    expect(draft.getAttribute("aria-selected")).toBe("true");
    expect(draft.getAttribute("data-dn-active")).toBe("");
    expect(draft.getAttribute("data-selected")).toBe("");
    expect(locked.hasAttribute("disabled")).toBe(true);

    await user.click(preview);
    await user.click(locked);

    expect(onActiveIdChange).toHaveBeenCalledWith("preview");
    expect(onActiveIdChange).toHaveBeenCalledTimes(1);
  });

  it("uses the requested shared tab presentation", () => {
    render(
      <PageTabs
        activeId="draft"
        tabStyle="underline-tabs"
        items={[{ id: "draft", label: "Draft" }]}
      />,
    );

    expect(screen.getByRole("tab").getAttribute("data-dn-presentation")).toBe(
      "underline-tabs",
    );
  });

  it("places its size on the tablist so tabs use the surrounding size scope", () => {
    render(
      <PageTabs
        activeId="draft"
        aria-label="Project pages"
        items={[{ id: "draft", label: "Draft" }]}
        size="2xl"
      />,
    );

    expect(screen.getByRole("tablist").getAttribute("data-dn-size")).toBe(
      "2xl",
    );
  });
});
