import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, Dialog } from "../../index";

describe("Dialog", () => {
  it("opens with keyboard activation on a Density Button trigger", async () => {
    const user = userEvent.setup();
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    try {
      render(
        <Dialog trigger={<Button>Open settings</Button>} title="Settings" />,
      );

      await user.tab();
      expect(document.activeElement).toBe(
        screen.getByRole("button", { name: "Open settings" }),
      );
      await user.keyboard("[Space]");
      expect(
        await screen.findByRole("dialog", { name: "Settings" }),
      ).toBeTruthy();
      expect(consoleError).not.toHaveBeenCalledWith(
        expect.stringContaining("nativeButton` prop is false"),
      );
    } finally {
      consoleError.mockRestore();
    }
  });

  it("opens and closes Dialog through its public trigger and close controls", async () => {
    const user = userEvent.setup();

    render(
      <Dialog
        trigger={<a href="#dialog">Open dialog</a>}
        title="Edit project"
        subtitle="Change project settings"
        actions={[
          { label: "Save changes", emphasis: "primary" },
          { label: "Delete project", color: "destructive" },
        ]}
        emphasis="secondary"
        size="lg"
      >
        Project settings form
      </Dialog>,
    );

    const trigger = screen.getByRole("button", { name: "Open dialog" });
    expect(trigger.tagName).toBe("A");
    expect(trigger.querySelector("button")).toBeNull();
    expect(trigger.getAttribute("data-dn-clickable")).toBeNull();
    await user.click(trigger);

    const dialog = await screen.findByRole("dialog", {
      name: "Edit project",
    });
    expect(dialog.getAttribute("data-dn-padding")).toBeNull();
    expect(dialog.getAttribute("data-dn-depth")).toBeNull();
    expect(dialog.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(dialog.getAttribute("data-dn-size")).toBe("lg");
    expect(dialog.textContent).toContain("Change project settings");
    expect(dialog.textContent).toContain("Project settings form");
    expect(
      screen
        .getByRole("button", { name: "Save changes" })
        .classList.contains("dn-base-ui-button"),
    ).toBe(true);
    expect(
      screen
        .getByRole("button", { name: "Delete project" })
        .getAttribute("data-dn-color"),
    ).toBe("destructive");
    expect(
      screen
        .getByRole("button", { name: "Save changes" })
        .hasAttribute("data-dn-color"),
    ).toBe(false);
    expect(
      screen.getAllByRole("button").map((button) => button.textContent),
    ).toEqual(["Save changes", "Delete project"]);

    const title = screen.getByText("Edit project");
    const description = screen.getByText("Change project settings");
    const heading = title.closest(".dn-base-ui-heading");
    expect(heading?.getAttribute("data-dn-padding")).toBe("false");
    expect(heading?.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(heading?.getAttribute("data-dn-size")).toBe("lg");
    expect(heading?.contains(description)).toBe(true);
    expect(title.tagName).toBe("H2");
    expect(description.tagName).toBe("P");
    expect(description.closest(".dn-base-ui-heading-subtitle")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Save changes" }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Edit project" })).toBeNull();
    });
  });

  it("applies explicit padding to the visible popup", async () => {
    const user = userEvent.setup();

    render(
      <Dialog
        trigger={<button type="button">Open flush dialog</button>}
        title="Flush dialog"
        padding={false}
      >
        Flush content
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open flush dialog" }));

    expect(
      (
        await screen.findByRole("dialog", { name: "Flush dialog" })
      ).getAttribute("data-dn-padding"),
    ).toBe("false");
  });

  it("renders a controlled dialog without a trigger", async () => {
    render(
      <Dialog open onOpenChange={() => {}} title="Controlled dialog">
        Controlled content
      </Dialog>,
    );

    expect(
      await screen.findByRole("dialog", { name: "Controlled dialog" }),
    ).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(1);
    expect(
      screen
        .getByRole("button", { name: "Close" })
        .classList.contains("dn-base-ui-button"),
    ).toBe(true);
  });

  it("uses closeLabel for its default dismiss action", async () => {
    render(
      <Dialog
        closeLabel="Dismiss dialog"
        open
        onOpenChange={() => {}}
        title="Controlled dialog"
      />,
    );

    expect(
      await screen.findByRole("button", { name: "Dismiss dialog" }),
    ).toBeTruthy();
  });

  it("adds a Close x when dismissable without replacing its default close action", async () => {
    const user = userEvent.setup();
    render(
      <Dialog dismissable trigger={<button type="button">Open dialog</button>}>
        Dialog content
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(2);
    const dismiss = screen.getAllByRole("button", { name: "Close" })[0];
    expect(dismiss.closest(".dn-base-ui-dialog-popup")).toBeTruthy();
    expect(dismiss.closest(".dn-base-ui-heading")).toBeNull();
    await user.click(dismiss);
    await waitFor(() =>
      expect(screen.queryByText("Dialog content")).toBeNull(),
    );
  });
});
