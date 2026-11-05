import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "../components/Dialog/Dialog";
import { DropdownMenu } from "../components/DropdownMenu/DropdownMenu";
import { Tooltip } from "../components/Tooltip/Tooltip";
import { AlertDialog } from "../components/AlertDialog/AlertDialog";
import { Command } from "../components/Command/Command";
import { Drawer } from "../components/Drawer/Drawer";
import { Select } from "../components/Select/Select";
import { Combobox } from "../components/Combobox/Combobox";
import { Popover } from "../components/Popover/Popover";
import { PreviewCard } from "../components/PreviewCard/PreviewCard";
import { ContextMenu } from "../components/ContextMenu/ContextMenu";

afterEach(() => document.querySelector("#overlay-motion-test")?.remove());

function loadStyles() {
  const style = document.createElement("style");
  style.id = "overlay-motion-test";
  style.textContent = readFileSync(
    "src/react/shared/overlayMotion.css",
    "utf8",
  );
  document.head.append(style);
  return style;
}

describe("overlay motion", () => {
  it.each([
    [
      "Select",
      <Select open items={[{ value: "one", label: "One" }]} />,
      ".dn-base-ui-select-popup",
    ],
    [
      "Combobox",
      <Combobox open items={[{ value: "one", label: "One" }]} />,
      ".dn-base-ui-combobox-popup",
    ],
    [
      "Popover",
      <Popover open trigger={<button>Details</button>}>
        Details
      </Popover>,
      ".dn-base-ui-popover-popup",
    ],
    [
      "PreviewCard",
      <PreviewCard open trigger={<a href="#preview">Preview</a>}>
        Preview
      </PreviewCard>,
      ".dn-base-ui-preview-card-popup",
    ],
    [
      "ContextMenu",
      <ContextMenu open trigger={<button>Actions</button>} items={[]} />,
      ".dn-base-ui-context-menu-popup",
    ],
  ])("gives %s the shared anchored motion", (_name, element, selector) => {
    render(element);
    expect(
      document
        .querySelector(selector)
        ?.classList.contains("dn-overlay-motion-anchored"),
    ).toBe(true);
  });

  it.each([
    [
      "AlertDialog",
      <AlertDialog open title="Confirm" />,
      ".dn-base-ui-alert-dialog-popup",
      ".dn-base-ui-alert-dialog-backdrop",
    ],
    [
      "Command",
      <Command
        open
        onOpenChange={() => {}}
        inputValue=""
        onInputValueChange={() => {}}
        items={[]}
      />,
      ".dn-base-ui-command-popup",
      ".dn-base-ui-command-backdrop",
    ],
  ])(
    "gives %s modal motion and a fading backdrop",
    (_name, element, popup, backdrop) => {
      render(element);
      expect(
        document
          .querySelector(popup)
          ?.classList.contains("dn-overlay-motion-modal"),
      ).toBe(true);
      expect(
        document
          .querySelector(backdrop)
          ?.classList.contains("dn-overlay-motion-backdrop"),
      ).toBe(true);
    },
  );

  it("keeps the combobox popup mounted while filtering", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        open
        items={[
          { value: "apple", label: "Apple" },
          { value: "banana", label: "Banana" },
        ]}
      />,
    );
    const popup = document.querySelector(".dn-base-ui-combobox-popup")!;
    await waitFor(() =>
      expect(popup.hasAttribute("data-starting-style")).toBe(false),
    );
    await user.type(screen.getByRole("combobox"), "Apple");
    expect(document.querySelector(".dn-base-ui-combobox-popup")).toBe(popup);
    expect(popup.hasAttribute("data-starting-style")).toBe(false);
  });

  it("gives drawers edge motion while retaining Base UI swipe ownership", () => {
    loadStyles();
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Drawer/Drawer.css",
      "utf8",
    );
    document.head.append(style);
    try {
      render(<Drawer open title="Details" />);
      const popup = screen.getByRole("dialog");
      expect(popup.classList.contains("dn-overlay-motion-drawer")).toBe(true);
      expect(getComputedStyle(popup).transitionDuration).toBe("200ms");
      popup.setAttribute("data-ending-style", "");
      expect(getComputedStyle(popup).transitionDuration).toBe("150ms");
      expect(getComputedStyle(popup).transform).toBe("translateX(100%)");
      popup.setAttribute("data-swiping", "");
      (popup as HTMLElement).style.transform = "translateY(24px)";
      (popup as HTMLElement).style.transition = "none";
      expect(getComputedStyle(popup).transform).toBe("translateY(24px)");
      expect(getComputedStyle(popup).transition).toBe("none");
      const mobile = Array.from(style.sheet!.cssRules).find(
        (rule) =>
          rule instanceof CSSMediaRule &&
          rule.conditionText === "(max-width: 767px)",
      ) as CSSMediaRule;
      const mobileStyle = document.createElement("style");
      mobileStyle.textContent = Array.from(mobile.cssRules)
        .map((rule) => rule.cssText)
        .join("\n");
      document.head.append(mobileStyle);
      try {
        (popup as HTMLElement).style.transform = "";
        expect(getComputedStyle(popup).transform).toBe("translateY(100%)");
      } finally {
        mobileStyle.remove();
      }
    } finally {
      style.remove();
    }
  });

  it("fades and scales only during entry and exit, with quicker exit timing", () => {
    loadStyles();
    const { container } = render(
      <div className="dn-overlay-motion dn-overlay-motion-anchored" />,
    );
    const popup = container.firstElementChild!;
    expect(getComputedStyle(popup).opacity).toBe("1");
    expect(getComputedStyle(popup).scale).toBe("1");
    expect(getComputedStyle(popup).transitionDuration).toBe("140ms");
    for (const state of ["data-starting-style", "data-ending-style"]) {
      popup.setAttribute(state, "");
      expect(getComputedStyle(popup).opacity).toBe("0");
      expect(getComputedStyle(popup).scale).toBe("0.98");
      popup.removeAttribute(state);
    }
    popup.setAttribute("data-ending-style", "");
    expect(getComputedStyle(popup).transitionDuration).toBe("100ms");
    popup.setAttribute("data-instant", "");
    expect(getComputedStyle(popup).transitionDuration).toBe("0s");
  });

  it("disables transitions for reduced motion", () => {
    const style = loadStyles();
    const sheet = style.sheet!;
    const reduced = Array.from(sheet.cssRules).find(
      (rule) =>
        rule instanceof CSSMediaRule &&
        rule.conditionText === "(prefers-reduced-motion: reduce)",
    ) as CSSMediaRule;
    // jsdom does not evaluate media preferences; verify the matching rule's effect directly.
    const reducedStyle = document.createElement("style");
    reducedStyle.textContent = Array.from(reduced.cssRules)
      .map((rule) => rule.cssText)
      .join("\n");
    document.head.append(reducedStyle);
    try {
      const { container } = render(
        <>
          <div className="dn-overlay-motion dn-overlay-motion-anchored" />
          <div className="dn-overlay-motion dn-overlay-motion-modal" />
          <div className="dn-overlay-motion dn-overlay-motion-backdrop" />
          <div className="dn-overlay-motion dn-overlay-motion-drawer" />
          <div className="dn-overlay-motion dn-overlay-motion-drawer-backdrop" />
        </>,
      );
      for (const element of Array.from(container.children)) {
        expect(getComputedStyle(element).transitionDuration).toBe("0s");
        element.setAttribute("data-ending-style", "");
        expect(getComputedStyle(element).transitionDuration).toBe("0s");
      }
    } finally {
      reducedStyle.remove();
    }
  });

  it("keeps centered popups anchored while the backdrop only fades", () => {
    loadStyles();
    const { container } = render(
      <>
        <div className="dn-overlay-motion dn-overlay-motion-modal" />
        <div className="dn-overlay-motion dn-overlay-motion-backdrop" />
      </>,
    );
    const [popup, backdrop] = Array.from(container.children);
    expect(getComputedStyle(popup).transformOrigin).toBe("0 0");
    expect(getComputedStyle(popup).transitionDuration).toBe("180ms");
    for (const element of [popup, backdrop]) {
      element.setAttribute("data-ending-style", "");
      expect(getComputedStyle(element).opacity).toBe("0");
      expect(getComputedStyle(element).transitionDuration).toBe("120ms");
    }
    expect(getComputedStyle(backdrop).scale).toBe("");
  });

  it("applies motion to public popups without changing dialog centering", async () => {
    render(
      <>
        <Tooltip open content="Helpful hint" trigger={<button>Help</button>} />
        <Dialog open title="Settings" />
      </>,
    );
    expect(
      screen
        .getByText("Helpful hint")
        .classList.contains("dn-overlay-motion-anchored"),
    ).toBe(true);
    expect(
      screen.getByRole("dialog").classList.contains("dn-overlay-motion-modal"),
    ).toBe(true);
    expect(
      document
        .querySelector(".dn-base-ui-dialog-backdrop")
        ?.classList.contains("dn-overlay-motion-backdrop"),
    ).toBe(true);
    expect(
      readFileSync("src/react/shared/overlayMotion.css", "utf8"),
    ).not.toMatch(/\btransform\s*:/);
  });

  it("applies the anchored treatment to menus and nested submenus", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu
        trigger={<button>Actions</button>}
        items={[
          {
            type: "submenu",
            id: "more",
            label: "More",
            items: [{ id: "copy", label: "Copy" }],
          },
        ]}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Actions" }));
    screen.getByRole("menuitem", { name: /More/ }).focus();
    await user.keyboard("{ArrowRight}");
    const menus = await screen.findAllByRole("menu");
    expect(menus).toHaveLength(2);
    for (const menu of menus) {
      expect(menu.classList.contains("dn-overlay-motion-anchored")).toBe(true);
    }
  });
});
