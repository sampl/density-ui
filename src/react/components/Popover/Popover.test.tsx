import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, Popover, PreviewCard, setDensityDebugMode } from "../../index";

describe("Popover", () => {
  it("scopes popup padding geometry to its explicit size", () => {
    render(
      <Popover open size="lg" padding="sm" trigger={<button>Details</button>}>
        Sized content
      </Popover>,
    );
    const popup = screen
      .getByText("Sized content")
      .closest(".dn-base-ui-popover-popup");
    expect(popup?.getAttribute("data-dn-size")).toBe("lg");
    expect(popup?.getAttribute("data-dn-padding")).toBe("sm");
  });
  it("opens with keyboard activation on a Density Button trigger", async () => {
    const user = userEvent.setup();
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    try {
      render(
        <Popover trigger={<Button>Open details</Button>}>
          Project details
        </Popover>,
      );

      await user.tab();
      expect(document.activeElement).toBe(
        screen.getByRole("button", { name: "Open details" }),
      );
      await user.keyboard("[Space]");
      expect(await screen.findByText("Project details")).toBeTruthy();
      expect(consoleError).not.toHaveBeenCalledWith(
        expect.stringContaining("nativeButton` prop is false"),
      );
    } finally {
      consoleError.mockRestore();
    }
  });

  it.each([
    { Overlay: Popover, name: "Popover", className: "popover" },
    { Overlay: PreviewCard, name: "PreviewCard", className: "preview-card" },
  ])("applies depth to the $name popup only", ({ Overlay, className }) => {
    const { rerender } = render(
      <Overlay open trigger={<button type="button">Open details</button>}>
        Project details
      </Overlay>,
    );
    const popup = screen
      .getByText("Project details")
      .closest(`.dn-base-ui-${className}-popup`)!;
    expect(popup.hasAttribute("data-dn-depth")).toBe(false);

    rerender(
      <Overlay
        open
        depth={-2}
        trigger={<button type="button">Open details</button>}
      >
        Project details
      </Overlay>,
    );
    expect(popup.getAttribute("data-dn-depth")).toBe("-2");
    expect(
      screen
        .getByRole("button", { name: "Open details" })
        .hasAttribute("data-dn-depth"),
    ).toBe(false);
  });

  it.each([
    { Overlay: Popover, name: "Popover", className: "popover" },
    { Overlay: PreviewCard, name: "PreviewCard", className: "preview-card" },
  ])(
    "colors the $name popup text and outline in debug mode",
    ({ Overlay, name, className }) => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        `src/react/components/${name}/${name}.css`,
        "utf8",
      );
      document.head.append(style);

      try {
        render(
          <Overlay open trigger={<a href="#details">Open details</a>}>
            <p>Project details</p>
          </Overlay>,
        );
        const content = screen.getByText("Project details");
        const popup = content.closest(`.dn-base-ui-${className}-popup`)!;
        const appearance = () => [
          getComputedStyle(popup).color,
          getComputedStyle(popup).outline,
          getComputedStyle(content).color,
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
    },
  );

  it.each([
    [undefined, "md"],
    ["none", "none"],
  ] as const)(
    "applies %s padding to its popup",
    async (padding, expectedPadding) => {
      const user = userEvent.setup();

      render(
        <Popover
          trigger={<a href="#popover">Open popover</a>}
          title="Project details"
          subtitle="Last updated today"
          padding={padding}
        >
          Popover content
        </Popover>,
      );

      const trigger = screen.getByRole("button", { name: "Open popover" });
      expect(trigger.tagName).toBe("A");
      expect(trigger.querySelector("button")).toBeNull();
      expect(trigger.getAttribute("data-dn-clickable")).toBeNull();
      await user.click(trigger);

      expect(
        (await screen.findByText("Popover content"))
          .closest(".dn-base-ui-popover-popup")
          ?.getAttribute("data-dn-padding"),
      ).toBe(expectedPadding);
      expect(
        screen
          .getByText("Popover content")
          .closest(".dn-base-ui-popover-popup")
          ?.getAttribute("data-dn-border"),
      ).toBeNull();
      expect(
        screen
          .getByText("Popover content")
          .closest(".dn-base-ui-popover-popup")
          ?.getAttribute("data-dn-radius"),
      ).toBe("sm");
      expect(
        screen
          .getByText("Popover content")
          .closest(".dn-base-ui-popover-popup")
          ?.getAttribute("data-dn-shadow"),
      ).toBe("md");
      expect(
        screen
          .getByText("Project details")
          .closest(".dn-base-ui-heading")
          ?.getAttribute("data-dn-padding"),
      ).toBe("md");
      expect(
        screen
          .getByText("Last updated today")
          .closest(".dn-base-ui-heading-subtitle"),
      ).toBeTruthy();
    },
  );

  it("renders its close action as a rounded Button", async () => {
    const user = userEvent.setup();

    render(
      <Popover
        trigger={<button type="button">Open popover</button>}
        closeLabel="Close popover"
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));

    const closeButton = await screen.findByRole("button", {
      name: "Close popover",
    });
    expect(closeButton.classList.contains("dn-base-ui-popover-close")).toBe(
      true,
    );
    expect(closeButton.classList.contains("dn-base-ui-button")).toBe(true);
    expect(closeButton.getAttribute("data-dn-clickable")).toBe("");
    expect(closeButton.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(closeButton.getAttribute("data-dn-radius")).toBe("sm");

    await user.click(closeButton);

    expect(screen.queryByText("Popover content")).toBeNull();
  });

  it("adds a Close x only when dismissable", async () => {
    const user = userEvent.setup();
    render(
      <Popover
        dismissable
        trigger={<button type="button">Open popover</button>}
      >
        Popover content
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    const dismiss = screen.getByRole("button", { name: "Close" });
    expect(dismiss.closest(".dn-base-ui-popover-popup")).toBeTruthy();
    expect(dismiss.closest(".dn-base-ui-heading")).toBeNull();
    await user.click(dismiss);
    expect(screen.queryByText("Popover content")).toBeNull();
  });
});
