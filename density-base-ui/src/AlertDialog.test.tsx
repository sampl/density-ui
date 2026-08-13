import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AlertDialog } from "./index";

describe("AlertDialog", () => {
  it("opens and closes AlertDialog through cancel action", async () => {
    const user = userEvent.setup();

    render(
      <AlertDialog
        trigger="Delete"
        title="Delete project"
        description="This cannot be undone"
        actions={[{ label: "Delete forever", emphasis: "primary" }]}
        cancelLabel="Keep project"
      >
        Confirm destructive action
      </AlertDialog>,
    );

    await user.click(screen.getByRole("button", { name: "Delete" }));

    const dialog = await screen.findByRole("alertdialog", {
      name: "Delete project",
    });
    expect(dialog.getAttribute("data-dn-presentation")).toBe("overlay");
    expect(dialog.getAttribute("data-dn-padding")).toBe("xl");
    expect(dialog.textContent).toContain("This cannot be undone");
    expect(dialog.textContent).toContain("Confirm destructive action");

    const title = screen.getByText("Delete project");
    const description = screen.getByText("This cannot be undone");
    const heading = title.parentElement;
    expect(heading?.className).toBe("dn-base-ui-overlay-heading");
    expect(heading?.getAttribute("data-dn-padding")).toBe("md");
    expect(heading?.contains(description)).toBe(true);
    expect(description.className).toBe(
      "dn-base-ui-overlay-heading-description",
    );

    await user.click(screen.getByRole("button", { name: "Delete forever" }));

    await waitFor(() => {
      expect(
        screen.queryByRole("alertdialog", { name: "Delete project" }),
      ).toBeNull();
    });
  });

  it("applies explicit padding to the visible popup", async () => {
    const user = userEvent.setup();

    render(
      <AlertDialog
        trigger="Open flush alert"
        title="Flush alert"
        padding="none"
      >
        Flush content
      </AlertDialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open flush alert" }));

    expect(
      (
        await screen.findByRole("alertdialog", { name: "Flush alert" })
      ).getAttribute("data-dn-padding"),
    ).toBe("none");
  });
});
