import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { VerticalGlobalNav } from "./index";

describe("VerticalGlobalNav", () => {
  it("keeps VerticalGlobalNav active state controlled and ignores disabled items", async () => {
    const onActiveIdChange = vi.fn();
    const user = userEvent.setup();

    render(
      <VerticalGlobalNav
        activeId="home"
        onActiveIdChange={onActiveIdChange}
        items={[
          { id: "home", label: "Home", icon: <span aria-hidden>H</span> },
          { id: "docs", label: "Docs", icon: <span aria-hidden>D</span> },
          {
            id: "admin",
            label: "Admin",
            icon: <span aria-hidden>A</span>,
            disabled: true,
          },
        ]}
      />,
    );

    const home = screen.getByRole("button", { name: "Home" });
    const docs = screen.getByRole("button", { name: "Docs" });
    const admin = screen.getByRole("button", { name: "Admin" });
    const navigation = screen.getByRole("navigation");
    expect(navigation.getAttribute("data-dn-padding")).toBe("md");
    expect(navigation.style.padding).toBe("var(--dn-size-control-pad)");
    expect(home.getAttribute("aria-current")).toBe("page");
    expect(home.getAttribute("data-dn-active")).toBe("");
    expect(home.getAttribute("data-dn-presentation")).toBe("button");
    expect(home.getAttribute("data-dn-emphasis")).toBe("ghost");
    expect(home.getAttribute("data-dn-size")).toBe("sm");
    expect(admin.hasAttribute("disabled")).toBe(true);

    await user.click(docs);
    await user.click(admin);

    expect(onActiveIdChange).toHaveBeenCalledWith("docs");
    expect(onActiveIdChange).toHaveBeenCalledTimes(1);
  });

  it("supports an explicit flush layout", () => {
    render(
      <VerticalGlobalNav
        activeId="home"
        items={[
          { id: "home", label: "Home", icon: <span aria-hidden>H</span> },
        ]}
        padding="none"
      />,
    );

    const navigation = screen.getByRole("navigation");
    expect(navigation.getAttribute("data-dn-padding")).toBe("none");
    expect(navigation.style.padding).toBe("var(--dn-size-control-pad)");
  });
});
