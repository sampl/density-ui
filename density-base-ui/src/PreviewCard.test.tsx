import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PreviewCard } from "./index";

describe("PreviewCard", () => {
  it.each([
    [undefined, "md"],
    ["none", "none"],
  ] as const)(
    "applies %s padding to its popup",
    async (padding, expectedPadding) => {
      const user = userEvent.setup();

      render(
        <PreviewCard
          href="/projects/example"
          trigger="Project preview"
          title="Project details"
          padding={padding}
        >
          Preview content
        </PreviewCard>,
      );

      await user.hover(screen.getByRole("link", { name: "Project preview" }));

      expect(
        (await screen.findByText("Preview content"))
          .closest("[data-dn-padding]")
          ?.getAttribute("data-dn-padding"),
      ).toBe(expectedPadding);
    },
  );
});
