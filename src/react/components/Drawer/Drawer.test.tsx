import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, Drawer, setDensityDebugMode } from "../../index";

describe("Drawer", () => {
  it.each([
    ["native", <Button>Open drawer</Button>, "BUTTON"],
    [
      "non-native",
      <Button nativeButton={false} render={<span />}>
        Open drawer
      </Button>,
      "SPAN",
    ],
  ])("supports a %s Density Button trigger", async (_, trigger, tagName) => {
    const user = userEvent.setup();
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    try {
      render(<Drawer title="Project details" trigger={trigger} />);

      const button = screen.getByRole("button", { name: "Open drawer" });
      expect(button.tagName).toBe(tagName);
      await user.tab();
      expect(document.activeElement).toBe(button);
      await user.keyboard("{Enter}");
      expect(
        await screen.findByRole("dialog", { name: "Project details" }),
      ).toBeTruthy();
      expect(consoleError).not.toHaveBeenCalledWith(
        expect.stringContaining("`nativeButton` prop"),
      );
    } finally {
      consoleError.mockRestore();
    }
  });

  it("colors the popup, body text, and swipe handle in debug mode", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Drawer/Drawer.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <Drawer open title="Project details">
          <p>Drawer content</p>
        </Drawer>,
      );
      const content = screen.getByText("Drawer content");
      const popup = screen.getByRole("dialog", { name: "Project details" });
      const handle = popup.querySelector(".dn-base-ui-drawer-handle")!;
      const appearance = () => [
        getComputedStyle(content).color,
        getComputedStyle(popup).outline,
        getComputedStyle(handle).background,
      ];
      const normal = appearance();
      const color = "var(--dn-color-debug)";

      setDensityDebugMode(true);
      expect(appearance()).toEqual([color, `1px solid ${color}`, color]);

      setDensityDebugMode(false);
      expect(appearance()).toEqual(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("keeps swipe dismissal on its handle", async () => {
    const user = userEvent.setup();

    render(
      <Drawer trigger={<a href="#drawer">Open drawer</a>}>
        Drawer content
      </Drawer>,
    );

    const trigger = screen.getByRole("button", { name: "Open drawer" });
    expect(trigger.tagName).toBe("A");
    expect(trigger.querySelector("button")).toBeNull();
    expect(trigger.getAttribute("data-dn-clickable")).toBeNull();
    await user.click(trigger);

    const popup = (await screen.findByText("Drawer content")).closest(
      ".dn-base-ui-drawer-popup",
    );
    expect(popup?.getAttribute("data-dn-depth")).toBeNull();
    expect(popup?.querySelector(".dn-base-ui-drawer-handle")).not.toBeNull();
    expect(
      screen
        .getByText("Drawer content")
        .closest(".dn-base-ui-drawer-content")
        ?.hasAttribute("data-base-ui-swipe-ignore"),
    ).toBe(true);
  });

  it("groups its title and description in the shared overlay heading", async () => {
    const user = userEvent.setup();

    render(
      <Drawer
        trigger={<button type="button">Open drawer</button>}
        title="Project details"
        subtitle="Recent workspace activity"
        emphasis="secondary"
        size="lg"
      >
        Drawer content
      </Drawer>,
    );

    await user.click(screen.getByRole("button", { name: "Open drawer" }));

    const title = await screen.findByText("Project details");
    const description = screen.getByText("Recent workspace activity");
    const heading = title.closest(".dn-base-ui-heading");
    expect(heading?.getAttribute("data-dn-padding")).toBe("false");
    expect(heading?.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(heading?.getAttribute("data-dn-size")).toBe("lg");
    expect(heading?.contains(description)).toBe(true);
    expect(title.tagName).toBe("H2");
    expect(description.tagName).toBe("P");
    expect(description.closest(".dn-base-ui-heading-subtitle")).toBeTruthy();
  });

  it.each([
    [undefined, null],
    [false, "false"],
  ] as const)(
    "applies %s padding to its popup",
    async (padding, expectedPadding) => {
      const user = userEvent.setup();

      render(
        <Drawer
          trigger={<button type="button">Open drawer</button>}
          title="Project details"
          padding={padding}
        >
          Drawer content
        </Drawer>,
      );

      await user.click(screen.getByRole("button", { name: "Open drawer" }));

      expect(
        (await screen.findByText("Drawer content"))
          .closest(".dn-base-ui-drawer-popup")
          ?.getAttribute("data-dn-padding"),
      ).toBe(expectedPadding);
      expect(
        screen
          .getByText("Drawer content")
          .closest(".dn-base-ui-drawer-content")
          ?.classList.contains("dn-base-ui-drawer-content"),
      ).toBe(true);
    },
  );

  it("renders a controlled drawer without a trigger", async () => {
    render(
      <Drawer open onOpenChange={() => {}} title="Controlled drawer">
        Controlled content
      </Drawer>,
    );

    expect(await screen.findByText("Controlled content")).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(1);
    expect(
      screen
        .getByRole("button", { name: "Close" })
        .classList.contains("dn-base-ui-button"),
    ).toBe(true);
  });

  it("marks only colored actions", async () => {
    const user = userEvent.setup();

    render(
      <Drawer
        trigger={<button type="button">Open drawer</button>}
        actions={[
          { label: "Cancel" },
          { label: "Delete project", color: "destructive" },
        ]}
      >
        Drawer content
      </Drawer>,
    );

    await user.click(screen.getByRole("button", { name: "Open drawer" }));

    expect(
      (
        await screen.findByRole("button", { name: "Delete project" })
      ).getAttribute("data-dn-color"),
    ).toBe("destructive");
    expect(
      screen
        .getByRole("button", { name: "Cancel" })
        .hasAttribute("data-dn-color"),
    ).toBe(false);
    expect(
      screen
        .getByRole("button", { name: "Cancel" })
        .classList.contains("dn-base-ui-button"),
    ).toBe(true);
    expect(
      screen.getAllByRole("button").map((button) => button.textContent),
    ).toEqual(["Cancel", "Delete project"]);

    await user.click(screen.getByRole("button", { name: "Delete project" }));
    await waitFor(() =>
      expect(screen.queryByText("Drawer content")).toBeNull(),
    );
  });

  it("uses closeLabel for its default dismiss action", async () => {
    render(
      <Drawer
        closeLabel="Dismiss drawer"
        open
        onOpenChange={() => {}}
        title="Controlled drawer"
      />,
    );

    expect(
      await screen.findByRole("button", { name: "Dismiss drawer" }),
    ).toBeTruthy();
  });

  it("adds a Close x when dismissable", async () => {
    const user = userEvent.setup();
    render(
      <Drawer dismissable trigger={<button type="button">Open drawer</button>}>
        Drawer content
      </Drawer>,
    );

    await user.click(screen.getByRole("button", { name: "Open drawer" }));
    const dismiss = screen.getAllByRole("button", { name: "Close" })[0];
    expect(dismiss.closest(".dn-base-ui-drawer-popup")).toBeTruthy();
    expect(dismiss.closest(".dn-base-ui-heading")).toBeNull();
    await user.click(dismiss);
    await waitFor(() =>
      expect(screen.queryByText("Drawer content")).toBeNull(),
    );
  });
});
