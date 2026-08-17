import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PreviewCard } from "./index";

describe("PreviewCard", () => {
  it("uses the card presentation surface background", () => {
    expect(
      readFileSync("../density-css/src/presentation-card.css", "utf8"),
    ).toContain("background: var(--dn-color-surface)");
  });

  it.each([
    [undefined, "md"],
    ["none", "none"],
  ] as const)(
    "applies %s padding to its popup",
    async (padding, expectedPadding) => {
      const user = userEvent.setup();

      render(
        <PreviewCard
          trigger={<a href="/projects/example">Project preview</a>}
          title="Project details"
          subtitle="Last updated today"
          padding={padding}
        >
          Preview content
        </PreviewCard>,
      );

      const trigger = screen.getByRole("link", { name: "Project preview" });
      expect(trigger.querySelector("a")).toBeNull();
      expect(trigger.getAttribute("data-dn-presentation")).toBeNull();
      await user.hover(trigger);

      expect(
        (await screen.findByText("Preview content"))
          .closest("[data-dn-padding]")
          ?.getAttribute("data-dn-padding"),
      ).toBe(expectedPadding);
      expect(
        screen
          .getByText("Project details")
          .closest(".dn-base-ui-section-title"),
      ).toBeTruthy();
      expect(
        screen
          .getByText("Last updated today")
          .closest(".dn-base-ui-section-title-subtitle"),
      ).toBeTruthy();
    },
  );
});
