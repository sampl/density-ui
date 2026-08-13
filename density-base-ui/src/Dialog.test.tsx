import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "./index";

describe("Dialog", () => {
  it("opens and closes Dialog through its public trigger and close controls", async () => {
    const user = userEvent.setup();

    render(
      <Dialog
        trigger="Open dialog"
        title="Edit project"
        subtitle="Change project settings"
        actions={[{ label: "Save changes", emphasis: "primary" }]}
        emphasis="secondary"
        size="lg"
      >
        Project settings form
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open dialog" }));

    const dialog = await screen.findByRole("dialog", {
      name: "Edit project",
    });
    expect(dialog.getAttribute("data-dn-presentation")).toBe("overlay");
    expect(dialog.getAttribute("data-dn-padding")).toBe("xl");
    expect(dialog.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(dialog.getAttribute("data-dn-size")).toBe("lg");
    expect(dialog.textContent).toContain("Change project settings");
    expect(dialog.textContent).toContain("Project settings form");
    expect(screen.getByRole("button", { name: "Save changes" })).toBeTruthy();

    const title = screen.getByText("Edit project");
    const description = screen.getByText("Change project settings");
    const heading = title.closest(".dn-base-ui-section-title");
    expect(heading?.getAttribute("data-dn-padding")).toBe("md");
    expect(heading?.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(heading?.getAttribute("data-dn-size")).toBe("lg");
    expect(heading?.contains(description)).toBe(true);
    expect(title.tagName).toBe("H2");
    expect(description.tagName).toBe("P");
    expect(
      description.closest(".dn-base-ui-section-title-subtitle"),
    ).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Save changes" }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Edit project" })).toBeNull();
    });
  });

  it("applies explicit padding to the visible popup", async () => {
    const user = userEvent.setup();

    render(
      <Dialog trigger="Open flush dialog" title="Flush dialog" padding="none">
        Flush content
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open flush dialog" }));

    expect(
      (
        await screen.findByRole("dialog", { name: "Flush dialog" })
      ).getAttribute("data-dn-padding"),
    ).toBe("none");
  });
});
