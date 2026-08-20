import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Breadcrumb } from "../index";

describe("Breadcrumb", () => {
  it("uses visible label presentation for labels and chevrons", () => {
    const { container } = render(
      <Breadcrumb
        items={[
          { href: "/", label: "Home" },
          { href: "/library", label: "Library" },
          { label: "Current" },
        ]}
      />,
    );

    expect(
      screen
        .getByRole("link", { name: "Home" })
        .getAttribute("data-dn-presentation"),
    ).toBe("label");
    expect(screen.getByText("Current").getAttribute("aria-current")).toBe(
      "page",
    );
    expect(
      screen.getByText("Current").getAttribute("data-dn-presentation"),
    ).toBe("label");
    const chevrons = [...container.querySelectorAll("svg")];
    expect(chevrons).toHaveLength(2);
    chevrons.forEach((chevron) => {
      expect(chevron.getAttribute("data-dn-presentation")).toBe("label");
      expect(chevron.getAttribute("data-dn-emphasis")).toBe("secondary");
    });
  });
});
