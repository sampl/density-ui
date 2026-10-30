import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PreviewCard } from "../../index";

describe("PreviewCard", () => {
  it.each([
    [undefined, null],
    [false, "false"],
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
      expect(trigger.getAttribute("data-dn-clickable")).toBeNull();
      await user.hover(trigger);

      expect(
        (await screen.findByText("Preview content"))
          .closest(".dn-base-ui-preview-card-popup")
          ?.getAttribute("data-dn-padding"),
      ).toBe(expectedPadding);
      expect(
        screen
          .getByText("Project details")
          .closest(".dn-base-ui-heading")
          ?.getAttribute("data-dn-padding"),
      ).toBe("false");
      expect(
        screen
          .getByText("Last updated today")
          .closest(".dn-base-ui-heading-subtitle"),
      ).toBeTruthy();
    },
  );

  it("reports dismissal from its opt-in Close x", async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(
      <PreviewCard
        dismissable
        onDismiss={onDismiss}
        trigger={<a href="/projects/example">Project preview</a>}
      >
        Preview content
      </PreviewCard>,
    );

    await user.hover(screen.getByRole("link", { name: "Project preview" }));
    const dismiss = await screen.findByRole("button", { name: "Close" });
    expect(dismiss.closest(".dn-base-ui-preview-card-popup")).toBeTruthy();
    expect(dismiss.closest(".dn-base-ui-heading")).toBeNull();
    await user.click(dismiss);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
