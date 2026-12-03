import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion, Button } from "../../index";

const accordionStyles = readFileSync(
  "./src/react/components/Accordion/Accordion.css",
  "utf8",
);

describe("Accordion", () => {
  it("uses step-down color for standalone slot icons", () => {
    expect(accordionStyles).toMatch(
      /\.dn-base-ui-accordion-header:not\(:disabled, \[data-disabled\]\)\s*> :is\(\.dn-base-ui-accordion-header-start, \.dn-base-ui-accordion-header-end\)\s*> svg\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it("steps down chevron color while preserving the disabled foreground", () => {
    expect(accordionStyles).toMatch(
      /\.dn-base-ui-accordion-chevron-icon\s*\{[^}]*color:\s*var\(--dn-color-text-step-down\);/s,
    );
    expect(accordionStyles).toMatch(
      /\.dn-base-ui-accordion-header:is\(:disabled, \[data-disabled\]\)\s+\.dn-base-ui-accordion-chevron-icon\s*\{[^}]*color:\s*currentColor;/s,
    );
  });

  it.each([
    { name: "title only", start: false, end: false },
    { name: "trailing controls only", start: false, end: true },
    { name: "leading content only", start: true, end: false },
    { name: "both control edges", start: true, end: true },
  ])("reserves flexible title space with $name", ({ start, end }) => {
    const stylesheet = document.createElement("style");
    stylesheet.textContent = accordionStyles;
    document.head.append(stylesheet);

    try {
      const { container } = render(
        <Accordion
          items={[
            {
              id: "section",
              label: "A section title that may need to truncate",
              content: "Section content",
              childrenStart: start ? <span>Leading icon</span> : undefined,
              childrenEnd: end ? <span>Trailing action</span> : undefined,
              chevronPosition: end ? "end" : "none",
            },
          ]}
        />,
      );
      const header = container.querySelector<HTMLElement>(
        ".dn-base-ui-accordion-header",
      )!;
      const title = header.querySelector<HTMLElement>(
        ".dn-base-ui-accordion-header-content",
      )!;
      const controls = header.querySelectorAll<HTMLElement>(
        ".dn-base-ui-accordion-header-start, .dn-base-ui-accordion-header-end",
      );

      expect(getComputedStyle(header).display).toBe("flex");
      expect(getComputedStyle(title).flexGrow).toBe("1");
      expect(getComputedStyle(title).flexShrink).toBe("1");
      expect(getComputedStyle(title).minWidth).toBe("0");
      const label = title.firstElementChild!;
      expect(getComputedStyle(label).overflow).toBe("hidden");
      expect(getComputedStyle(label).textOverflow).toBe("ellipsis");
      expect(controls).toHaveLength(Number(start) + Number(end));
      controls.forEach((control) => {
        expect(getComputedStyle(control).flexShrink).toBe("0");
      });
    } finally {
      stylesheet.remove();
    }
  });

  it("keeps header actions trailing and independent from disclosure", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <Accordion
        items={[
          {
            id: "files",
            label: "Files",
            content: "File list",
            chevronPosition: "start",
            headerActions: <Button onClick={onAction}>New file</Button>,
          },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Files" });
    const action = screen.getByRole("button", { name: "New file" });
    expect(trigger.contains(action)).toBe(false);
    expect(action.closest("h3")).toBeNull();
    expect(action.closest(".dn-base-ui-accordion-header-row")).toBe(
      trigger.closest(".dn-base-ui-accordion-header-row"),
    );
    expect(
      trigger.querySelector(".dn-base-ui-accordion-chevron-icon--start"),
    ).toBeTruthy();

    await user.click(action);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    trigger.focus();
    await user.keyboard("{Tab}{Enter}");
    expect(document.activeElement).toBe(action);
    expect(onAction).toHaveBeenCalledTimes(2);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  it.each([true, false])(
    "borders the whole header row with border=%s and preserves control focus",
    async (border) => {
      const user = userEvent.setup();
      const stylesheet = document.createElement("style");
      stylesheet.textContent = [
        readFileSync("src/core/styles/internal.css", "utf8"),
        // The DOM test environment does not track :focus-visible; an attribute
        // with equal specificity exercises its real cascade against the row border.
        readFileSync("src/core/styles/clickable.css", "utf8").replaceAll(
          ":focus-visible",
          "[data-test-focus-visible]",
        ),
        accordionStyles,
      ].join("\n");
      document.head.append(stylesheet);
      try {
        render(
          <Accordion
            border={border}
            items={[
              {
                id: "files",
                label: "Files",
                content: "File list",
                headerActions: <Button>New file</Button>,
              },
            ]}
          />,
        );
        const trigger = screen.getByRole("button", { name: "Files" });
        const action = screen.getByRole("button", { name: "New file" });
        const row = trigger.closest<HTMLElement>(
          ".dn-base-ui-accordion-header-row",
        )!;
        expect(row.contains(action)).toBe(true);
        expect(row.getAttribute("data-dn-border")).toBe(
          border ? "border" : "none",
        );
        expect(getComputedStyle(row).outline).toBe(
          border ? "1px solid var(--dn-color-border)" : "0",
        );
        expect(getComputedStyle(trigger).outline).toBe("0");
        await user.tab();
        expect(document.activeElement).toBe(trigger);
        trigger.setAttribute("data-test-focus-visible", "");
        expect(getComputedStyle(trigger).outline).toBe(
          "1px solid var(--dn-color-focus)",
        );
        await user.tab();
        expect(document.activeElement).toBe(action);
        action.setAttribute("data-test-focus-visible", "");
        expect(getComputedStyle(action).outline).toBe(
          "1px solid var(--dn-color-focus)",
        );
      } finally {
        stylesheet.remove();
      }
    },
  );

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
    expect(container.firstElementChild?.hasAttribute("data-dn-size")).toBe(
      false,
    );
    expect(trigger.hasAttribute("data-dn-clickable")).toBe(true);
    expect(trigger.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(trigger.getAttribute("data-dn-border")).toBe("none");
    expect(
      trigger
        .closest(".dn-base-ui-accordion-header-row")
        ?.getAttribute("data-dn-border"),
    ).toBe("border");
    expect(trigger.getAttribute("data-dn-depth")).toBe("0");
    expect(trigger.getAttribute("data-dn-padding")).toBe("md");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(
      trigger.querySelector(".dn-base-ui-accordion-chevron-icon"),
    ).toBeNull();

    await user.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const panelWrapper = screen
      .getByText("Usage panel")
      .closest(".dn-base-ui-accordion-panel");
    const panel = screen
      .getByText("Usage panel")
      .closest(".dn-base-ui-accordion-panel > *");
    expect(panelWrapper?.getAttribute("data-dn-border")).toBe("border");
    expect(panel).toBeTruthy();
    expect(panel?.getAttribute("data-dn-depth")).toBe("-1");
    expect(panel?.getAttribute("data-dn-padding")).toBe("md");
    expect(panel?.getAttribute("data-dn-size")).toBeNull();
    expect(panel?.getAttribute("data-dn-border")).toBe("none");
    expect(trigger.getAttribute("data-dn-depth")).toBe("0");
    expect(trigger.hasAttribute("data-panel-open")).toBe(true);
  });

  it("uses an accordion heading and its own native trigger anatomy", async () => {
    const user = userEvent.setup();

    render(
      <Accordion
        items={[
          {
            id: "usage",
            label: "Usage",
            content: "Usage panel",
          },
        ]}
      />,
    );

    const heading = screen.getByRole("heading", { name: "Usage" });
    const trigger = screen.getByRole("button", { name: "Usage" });

    expect(heading.tagName).toBe("H3");
    expect(heading.firstElementChild).toBe(trigger);
    expect(trigger.classList.contains("dn-base-ui-list-item")).toBe(false);
    expect(screen.queryByRole("listitem")).toBeNull();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.keyboard("{Tab}{Enter}");

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  it("keeps disabled accordion triggers non-interactive", async () => {
    const user = userEvent.setup();

    render(
      <Accordion
        items={[
          {
            id: "disabled",
            label: "Disabled section",
            content: "Disabled panel",
            disabled: true,
          },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Disabled section" });
    expect(trigger.hasAttribute("data-disabled")).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("keeps search-discoverable closed panels mounted", () => {
    render(
      <Accordion
        hiddenUntilFound
        items={[
          {
            id: "usage",
            label: "Usage",
            content: "Usage panel",
          },
        ]}
      />,
    );

    const panel = screen
      .getByText("Usage panel")
      .closest(".dn-base-ui-accordion-panel");
    expect(panel).toBeTruthy();
    expect(panel?.getAttribute("hidden")).toBe("until-found");
  });

  it("removes borders from both the header and expanded content when disabled", async () => {
    const user = userEvent.setup();

    render(
      <Accordion
        border={false}
        items={[
          {
            id: "usage",
            label: "Usage without borders",
            content: "Usage panel without borders",
          },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", {
      name: "Usage without borders",
    });
    expect(trigger.getAttribute("data-dn-border")).toBe("none");

    await user.click(trigger);

    const panelWrapper = screen
      .getByText("Usage panel without borders")
      .closest(".dn-base-ui-accordion-panel");
    const panel = screen
      .getByText("Usage panel without borders")
      .closest(".dn-base-ui-accordion-panel > *");
    expect(panelWrapper?.getAttribute("data-dn-border")).toBe("none");
    expect(panel?.getAttribute("data-dn-border")).toBe("none");
  });

  it("adds borders to both the header and expanded content when enabled", async () => {
    const user = userEvent.setup();

    render(
      <Accordion
        border
        items={[
          {
            id: "usage",
            label: "Usage with borders",
            content: "Usage panel with borders",
          },
        ]}
      />,
    );

    const trigger = screen.getByRole("button", {
      name: "Usage with borders",
    });
    expect(trigger.getAttribute("data-dn-border")).toBe("none");
    expect(
      trigger
        .closest(".dn-base-ui-accordion-header-row")
        ?.getAttribute("data-dn-border"),
    ).toBe("border");

    await user.click(trigger);

    const panelWrapper = screen
      .getByText("Usage panel with borders")
      .closest(".dn-base-ui-accordion-panel");
    const panel = screen
      .getByText("Usage panel with borders")
      .closest(".dn-base-ui-accordion-panel > *");
    expect(panelWrapper?.getAttribute("data-dn-border")).toBe("border");
    expect(panel?.getAttribute("data-dn-border")).toBe("none");
  });

  it("uses shared presentation props, lets items override item padding, and preserves slots", async () => {
    const user = userEvent.setup();

    render(
      <Accordion
        headerDepth={0}
        padding="lg"
        panelDepth={1}
        size="lg"
        value={["settings", "advanced"]}
        onValueChange={() => {}}
        items={[
          {
            id: "settings",
            label: "Settings",
            childrenStart: <span>Start icon</span>,
            childrenEnd: <span>End action</span>,
            depth: -2,
            content: "Settings panel",
            padding: "none",
          },
          {
            id: "advanced",
            label: "Advanced",
            childrenStart: <span>Advanced start</span>,
            childrenEnd: <span>Advanced end</span>,
            content: "Advanced panel",
          },
        ]}
      />,
    );

    const accordion = screen
      .getByText("Settings panel")
      .closest(".dn-base-ui-accordion");
    expect(accordion?.getAttribute("data-dn-size")).toBe("lg");

    const settingsTrigger = screen.getByRole("button", {
      name: "Start icon Settings End action",
    });
    expect(settingsTrigger.getAttribute("data-dn-depth")).toBe("-2");
    expect(settingsTrigger.getAttribute("data-dn-padding")).toBe("none");
    expect(settingsTrigger.hasAttribute("data-dn-size")).toBe(false);
    expect(screen.getByText("Start icon")).toBeTruthy();
    expect(screen.getByText("End action")).toBeTruthy();

    const settingsPanel = screen
      .getByText("Settings panel")
      .closest(".dn-base-ui-accordion-panel > *");
    expect(settingsPanel?.getAttribute("data-dn-depth")).toBe("1");
    expect(settingsPanel?.getAttribute("data-dn-padding")).toBe("none");
    expect(
      settingsTrigger
        .closest(".dn-base-ui-accordion-item")
        ?.getAttribute("data-dn-padding"),
    ).toBe("none");
    expect(accordion?.getAttribute("data-dn-padding")).toBe("lg");
    expect(settingsPanel?.hasAttribute("data-dn-size")).toBe(false);

    const advancedTrigger = screen.getByRole("button", {
      name: "Advanced start Advanced Advanced end",
    });
    expect(advancedTrigger.getAttribute("data-dn-depth")).toBe("0");
    expect(advancedTrigger.getAttribute("data-dn-padding")).toBe("lg");
    expect(screen.getByText("Advanced start")).toBeTruthy();
    expect(screen.getByText("Advanced end")).toBeTruthy();

    const advancedPanel = screen
      .getByText("Advanced panel")
      .closest(".dn-base-ui-accordion-panel > *");
    expect(advancedPanel?.getAttribute("data-dn-depth")).toBe("1");
    expect(advancedPanel?.getAttribute("data-dn-padding")).toBe("lg");
    expect(advancedPanel?.hasAttribute("data-dn-size")).toBe(false);

    await user.click(settingsTrigger);
    expect(settingsTrigger.getAttribute("data-dn-depth")).toBe("-2");
    expect(settingsPanel?.getAttribute("data-dn-depth")).toBe("1");
  });

  it("defaults to no chevron and places explicit chevrons at either edge", () => {
    render(
      <Accordion
        items={[
          {
            id: "details",
            label: "Details",
            content: "Details panel",
            chevronPosition: "end",
          },
        ]}
      />,
    );

    const details = screen.getByRole("button", { name: "Details" });
    expect(
      details.querySelector(".dn-base-ui-accordion-chevron-icon--end"),
    ).toBeTruthy();

    render(
      <Accordion
        items={[
          {
            id: "start",
            label: "Start chevron",
            content: "Start panel",
            childrenStart: <span>Start content</span>,
            chevronPosition: "start",
          },
        ]}
      />,
    );

    const startChevron = screen
      .getByRole("button", { name: "Start content Start chevron" })
      .querySelector(".dn-base-ui-accordion-chevron-icon--start");
    expect(startChevron?.previousElementSibling).toBeNull();
  });

  it("groups end content before an end chevron", () => {
    render(
      <Accordion
        items={[
          {
            id: "details",
            label: "Details",
            content: "Details panel",
            childrenEnd: <span>End action</span>,
            chevronPosition: "end",
          },
        ]}
      />,
    );

    const endControls = screen
      .getByRole("button", { name: "Details End action" })
      .querySelector(".dn-base-ui-accordion-header-end");
    expect(endControls?.children).toHaveLength(2);
    expect(endControls?.firstElementChild?.textContent).toBe("End action");
    expect(
      endControls?.lastElementChild?.classList.contains(
        "dn-base-ui-accordion-chevron-icon--end",
      ),
    ).toBe(true);
  });

  it("fills a bounded accordion and scrolls only marked item content", () => {
    render(
      <Accordion
        fill
        value={["scrolling", "static"]}
        onValueChange={() => {}}
        items={[
          {
            id: "scrolling",
            label: "Scrolling",
            content: "Scrollable accordion content",
            scroll: true,
          },
          {
            id: "static",
            label: "Static",
            content: "Static accordion content",
          },
        ]}
      />,
    );

    const scrollingPanel = screen
      .getByText("Scrollable accordion content")
      .closest(".dn-base-ui-accordion-panel > *");
    const staticPanel = screen
      .getByText("Static accordion content")
      .closest(".dn-base-ui-accordion-panel > *");

    expect(
      scrollingPanel
        ?.closest(".dn-base-ui-accordion-item")
        ?.classList.contains("dn-base-ui-accordion-item--scroll"),
    ).toBe(true);
    expect(
      scrollingPanel?.querySelector(".dn-base-ui-scroll-area-viewport"),
    ).not.toBeNull();
    expect(
      staticPanel?.querySelector(".dn-base-ui-scroll-area-viewport"),
    ).toBeNull();
  });
});
