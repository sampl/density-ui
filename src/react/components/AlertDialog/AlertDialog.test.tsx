import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AlertDialog, Dialog, setDensityDebugMode } from "../../index";

describe("AlertDialog", () => {
  it.each([
    { Modal: AlertDialog, role: "alertdialog", name: "AlertDialog" },
    { Modal: Dialog, role: "dialog", name: "Dialog" },
  ])(
    "colors $name popup content and outline in debug mode",
    ({ Modal, role, name }) => {
      const style = document.createElement("style");
      style.textContent = [
        `src/react/components/${name}/${name}.css`,
        "src/react/components/Heading/Heading.css",
      ]
        .map((file) => readFileSync(file, "utf8"))
        .join("\n");
      document.head.append(style);

      try {
        render(
          <Modal open title="Delete project" subtitle="Confirm your choice">
            <p>Project data will be removed.</p>
          </Modal>,
        );
        const popup = screen.getByRole(role, { name: "Delete project" });
        const title = screen.getByText("Delete project");
        const subtitle = screen.getByText("Confirm your choice");
        const body = screen.getByText("Project data will be removed.");
        const color = "var(--dn-color-debug)";
        const appearance = () => [
          getComputedStyle(popup).color,
          getComputedStyle(popup).outline,
          getComputedStyle(body).color,
        ];
        const normal = appearance();

        setDensityDebugMode(true);
        expect(appearance()).toEqual([color, `1px solid ${color}`, color]);
        expect(getComputedStyle(title.parentElement!).color).toBe("inherit");
        expect(getComputedStyle(subtitle.parentElement!).color).toBe(color);

        setDensityDebugMode(false);
        expect(appearance()).toEqual(normal);
      } finally {
        setDensityDebugMode(false);
        style.remove();
      }
    },
  );

  it("opens and closes AlertDialog through supplied form actions", async () => {
    const user = userEvent.setup();

    render(
      <AlertDialog
        trigger={<a href="#delete">Delete</a>}
        title="Delete project"
        subtitle="This cannot be undone"
        actions={[
          { label: "Cancel deletion", emphasis: "primary" },
          {
            label: "Delete forever",
            color: "destructive",
            emphasis: "primary",
          },
        ]}
        emphasis="secondary"
        size="lg"
      >
        Confirm destructive action
      </AlertDialog>,
    );

    const trigger = screen.getByRole("button", { name: "Delete" });
    expect(trigger.tagName).toBe("A");
    expect(trigger.querySelector("button")).toBeNull();
    expect(trigger.getAttribute("data-dn-clickable")).toBeNull();
    await user.click(trigger);

    const dialog = await screen.findByRole("alertdialog", {
      name: "Delete project",
    });
    expect(dialog.getAttribute("data-dn-padding")).toBeNull();
    expect(dialog.getAttribute("data-dn-depth")).toBeNull();
    expect(dialog.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(dialog.getAttribute("data-dn-size")).toBe("lg");
    expect(dialog.textContent).toContain("This cannot be undone");
    expect(dialog.textContent).toContain("Confirm destructive action");

    const title = screen.getByText("Delete project");
    const description = screen.getByText("This cannot be undone");
    const heading = title.closest(".dn-base-ui-heading");
    expect(heading?.getAttribute("data-dn-padding")).toBe("false");
    expect(heading?.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(heading?.getAttribute("data-dn-size")).toBe("lg");
    expect(heading?.contains(description)).toBe(true);
    expect(title.tagName).toBe("H2");
    expect(description.tagName).toBe("P");
    expect(description.closest(".dn-base-ui-heading-subtitle")).toBeTruthy();
    expect(
      screen
        .getByRole("button", { name: "Cancel deletion" })
        .hasAttribute("data-dn-color"),
    ).toBe(false);
    expect(
      screen
        .getByRole("button", { name: "Cancel deletion" })
        .classList.contains("dn-base-ui-button"),
    ).toBe(true);
    expect(
      screen
        .getByRole("button", { name: "Delete forever" })
        .getAttribute("data-dn-color"),
    ).toBe("destructive");
    expect(
      screen.getAllByRole("button").map((button) => button.textContent),
    ).toEqual(["Cancel deletion", "Delete forever"]);

    await user.click(screen.getByRole("button", { name: "Delete forever" }));

    await waitFor(() => {
      expect(
        screen.queryByRole("alertdialog", { name: "Delete project" }),
      ).toBeNull();
    });
  });

  it("allows form actions to choose another status color", async () => {
    render(
      <AlertDialog
        open
        onOpenChange={() => {}}
        title="Archive project"
        actions={[{ label: "Archive", color: "success" }]}
      />,
    );

    expect(
      (await screen.findByRole("button", { name: "Archive" })).getAttribute(
        "data-dn-color",
      ),
    ).toBe("success");
  });

  it("applies explicit padding to the visible popup", async () => {
    const user = userEvent.setup();

    render(
      <AlertDialog
        trigger={<button type="button">Open flush alert</button>}
        title="Flush alert"
        padding={false}
      >
        Flush content
      </AlertDialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open flush alert" }));

    expect(
      (
        await screen.findByRole("alertdialog", { name: "Flush alert" })
      ).getAttribute("data-dn-padding"),
    ).toBe("false");
  });

  it("renders a controlled alert dialog without a trigger", async () => {
    render(
      <AlertDialog open onOpenChange={() => {}} title="Controlled alert">
        Controlled content
      </AlertDialog>,
    );

    expect(
      await screen.findByRole("alertdialog", { name: "Controlled alert" }),
    ).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Cancel" })).toHaveLength(1);
    expect(
      screen
        .getByRole("button", { name: "Cancel" })
        .classList.contains("dn-base-ui-button"),
    ).toBe(true);
  });

  it("uses closeLabel for its default Cancel action", async () => {
    render(
      <AlertDialog
        closeLabel="Keep project"
        open
        onOpenChange={() => {}}
        title="Controlled alert"
      />,
    );

    expect(
      await screen.findByRole("button", { name: "Keep project" }),
    ).toBeTruthy();
  });

  it("adds a Close x when dismissable", async () => {
    const user = userEvent.setup();
    render(
      <AlertDialog
        dismissable
        trigger={<button type="button">Open alert</button>}
      >
        Alert content
      </AlertDialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open alert" }));
    const dismiss = screen.getByRole("button", { name: "Close" });
    expect(dismiss.closest(".dn-base-ui-alert-dialog-popup")).toBeTruthy();
    expect(dismiss.closest(".dn-base-ui-heading")).toBeNull();
    await user.click(dismiss);
    await waitFor(() => expect(screen.queryByText("Alert content")).toBeNull());
  });
});
