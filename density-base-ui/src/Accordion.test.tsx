import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "./index";

describe("Accordion", () => {
  it("keeps default header and panel depth stable while expanding", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <Accordion
        items={[
          {
            id: "usage",
            label: "Usage",
            content: "Usage panel",
          },
        ]}
        className="custom-accordion"
      />,
    );

    const trigger = screen.getByRole("button", { name: "Usage" });
    expect(container.firstElementChild?.className).toBe(
      "dn-base-ui-accordion custom-accordion",
    );
    expect(trigger.getAttribute("data-dn-presentation")).toBe("button");
    expect(trigger.hasAttribute("data-dn-border")).toBe(true);
    expect(trigger.getAttribute("data-dn-depth")).toBe("1");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const panel =
      screen
        .getByText("Usage panel")
        .closest('[data-dn-presentation="panel"]');
    expect(panel).toBeTruthy();
    expect(panel?.getAttribute("data-dn-depth")).toBe("2");
    expect(panel?.getAttribute("data-dn-padding")).toBe("sm");
    expect(panel?.hasAttribute("data-dn-border")).toBe(true);
    expect(trigger.getAttribute("data-dn-depth")).toBe("1");
  });

  it("uses shared depths and preserves item slots with default and custom trigger content", async () => {
    const user = userEvent.setup();

    render(
      <Accordion
        headerDepth="3"
        panelDepth="4"
        renderTrigger={(item) => <strong>{item.label}</strong>}
        value={["settings", "advanced"]}
        onValueChange={() => {}}
        items={[
          {
            id: "settings",
            label: "Settings",
            childrenStart: <span>Start icon</span>,
            childrenEnd: <span>End action</span>,
            content: "Settings panel",
            panelPadding: "none",
          },
          {
            id: "advanced",
            label: "Advanced",
            childrenStart: <span>Advanced start</span>,
            childrenEnd: <span>Advanced end</span>,
            content: "Advanced panel",
            panelPadding: "lg",
          },
        ]}
      />,
    );

    const settingsTrigger = screen.getByRole("button", {
      name: "Start icon Settings End action",
    });
    expect(settingsTrigger.getAttribute("data-dn-depth")).toBe("3");
    expect(screen.getByText("Start icon")).toBeTruthy();
    expect(screen.getByText("End action")).toBeTruthy();

    const settingsPanel = screen
      .getByText("Settings panel")
      .closest('[data-dn-presentation="panel"]');
    expect(settingsPanel?.getAttribute("data-dn-depth")).toBe("4");
    expect(settingsPanel?.getAttribute("data-dn-padding")).toBe("none");

    const advancedTrigger = screen.getByRole("button", {
      name: "Advanced start Advanced Advanced end",
    });
    expect(advancedTrigger.getAttribute("data-dn-depth")).toBe("3");
    expect(screen.getByText("Advanced start")).toBeTruthy();
    expect(screen.getByText("Advanced end")).toBeTruthy();

    const advancedPanel = screen
      .getByText("Advanced panel")
      .closest('[data-dn-presentation="panel"]');
    expect(advancedPanel?.getAttribute("data-dn-depth")).toBe("4");
    expect(advancedPanel?.getAttribute("data-dn-padding")).toBe("lg");

    await user.click(settingsTrigger);
    expect(settingsTrigger.getAttribute("data-dn-depth")).toBe("3");
    expect(settingsPanel?.getAttribute("data-dn-depth")).toBe("4");
  });
});
