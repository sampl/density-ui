import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Avatar, Button, ButtonGroup, Close } from "../../index";
import { readFileSync } from "node:fs";

describe("Button", () => {
  it("removes the fixed text-button height when padding is false", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Button/Button.css",
      "utf8",
    );
    document.head.append(style);
    try {
      render(<Button padding={false}>Details</Button>);
      const button = screen.getByRole("button", { name: "Details" });
      expect(button.getAttribute("data-dn-padding")).toBe("false");
      expect(getComputedStyle(button).height).toBe("auto");
      expect(getComputedStyle(button).padding).toBe("0px");
    } finally {
      style.remove();
    }
  });

  it("shrinks square controls around their unchanged icon and restores standard sizing with padding", () => {
    const { rerender } = render(
      <Button square padding={false} aria-label="Details">
        <svg width="1em" height="1em" />
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Details" });
    expect(button.style.width).toBe("max-content");
    expect(button.style.height).toBe("auto");
    expect(button.querySelector("svg")?.getAttribute("width")).toBe("1em");
    expect(button.hasAttribute("data-dn-size")).toBe(false);
    rerender(
      <Button square padding aria-label="Details" size="lg">
        <svg width="1em" height="1em" />
      </Button>,
    );
    expect(button.style.width).toBe("var(--dn-size-current-height)");
    expect(button.style.height).toBe("");
    expect(button.getAttribute("data-dn-size")).toBe("lg");
  });

  it("sizes unpadded squares from larger custom content and working spinners", () => {
    const { rerender } = render(
      <Button square padding={false} aria-label="Custom action">
        <svg width="24" height="16" />
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Custom action" });
    expect(button.style.width).toBe("max-content");
    expect(button.style.height).toBe("auto");
    expect(button.style.aspectRatio).toBe("1 / 1");
    expect(button.querySelector("svg")?.getAttribute("width")).toBe("24");
    expect(button.querySelector("svg")?.getAttribute("height")).toBe("16");
    rerender(
      <Button square padding={false} aria-label="Custom action">
        <Avatar size="sm" fallback="AB" alt="Alex Brown" />
      </Button>,
    );
    expect(button.querySelector('[data-dn-size="sm"]')).toBeTruthy();
    expect(button.style.width).toBe("max-content");
    rerender(
      <Button square padding={false} working aria-label="Custom action">
        <svg width="24" height="24" />
      </Button>,
    );
    expect(button.querySelector(".dn-base-ui-spinner")).toBeTruthy();
    expect(
      button.querySelector(".dn-base-ui-spinner")?.hasAttribute("data-dn-size"),
    ).toBe(false);
    expect(button.style.width).toBe("max-content");
    expect(button.style.height).toBe("auto");
  });

  it.each(["mixed-size row", "ButtonGroup"] as const)(
    "keeps square controls from stretching or shrinking in a %s",
    (layout) => {
      const style = document.createElement("style");
      style.textContent = [
        "src/react/components/Button/Button.css",
        "src/react/components/ButtonGroup/ButtonGroup.css",
      ]
        .map((path) => readFileSync(path, "utf8"))
        .join("\n");
      document.head.append(style);
      try {
        const controls = (
          <>
            <Close size="2xs" aria-label="Small close" />
            <Close size="3xl" aria-label="Large close" />
          </>
        );
        render(
          layout === "ButtonGroup" ? (
            <ButtonGroup>
              {controls}
              <Button>Save</Button>
            </ButtonGroup>
          ) : (
            <div style={{ display: "flex", alignItems: "stretch" }}>
              {controls}
            </div>
          ),
        );
        const small = screen.getByRole("button", { name: "Small close" });
        const large = screen.getByRole("button", { name: "Large close" });
        expect(getComputedStyle(small.parentElement!).alignItems).toBe(
          "stretch",
        );
        for (const control of [small, large]) {
          const computed = getComputedStyle(control);
          expect(computed.alignSelf).toBe("center");
          expect(computed.flexShrink).toBe("0");
          expect(computed.aspectRatio).toBe("1 / 1");
          expect(computed.width).toBe("max-content");
          expect(computed.height).toBe("auto");
        }
      } finally {
        style.remove();
      }
    },
  );

  it("preserves caller height overrides on unpadded squares", () => {
    render(
      <Button
        square
        padding={false}
        aria-label="Custom action"
        style={{ height: 30, alignSelf: "end" }}
      >
        <svg width="24" height="24" />
      </Button>,
    );
    expect(
      screen.getByRole("button", { name: "Custom action" }).style.height,
    ).toBe("30px");
    expect(
      screen.getByRole("button", { name: "Custom action" }).style.alignSelf,
    ).toBe("end");
  });

  it("shows a decorative trailing chevron only when requested", () => {
    const { rerender } = render(<Button>Actions</Button>);
    const button = screen.getByRole("button", { name: "Actions" });
    expect(button.querySelector(".dn-base-ui-button-chevron")).toBeNull();

    rerender(
      <Button showChevron>
        Actions<span>More</span>
      </Button>,
    );
    const chevron = button.querySelector(".dn-base-ui-button-chevron");
    expect(chevron).toBeTruthy();
    expect(button.lastElementChild).toBe(chevron);
    expect(chevron?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("button", { name: "Actions More" })).toBe(button);
    expect(button.hasAttribute("showChevron")).toBe(false);

    rerender(<Button showChevron={false}>Actions</Button>);
    expect(button.querySelector(".dn-base-ui-button-chevron")).toBeNull();
  });

  it("keeps working chevrons except on spinner-only square buttons", () => {
    const { rerender } = render(
      <Button working showChevron>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.querySelector(".dn-base-ui-button-chevron")).toBeTruthy();
    rerender(
      <Button working square showChevron>
        Save
      </Button>,
    );
    expect(button.querySelector(".dn-base-ui-button-chevron")).toBeNull();
    expect(button.querySelector(".dn-base-ui-spinner")).toBeTruthy();
  });

  it("keeps working button emphasis while lowering its spinner emphasis", () => {
    render(
      <Button working emphasis="primary">
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(
      button
        .querySelector(".dn-base-ui-spinner")
        ?.getAttribute("data-dn-emphasis"),
    ).toBe("tertiary");
  });

  it("retains content supplied by a custom render element", () => {
    render(<Button nativeButton={false} render={<a href="#docs">Docs</a>} />);
    expect(screen.getByRole("button", { name: "Docs" })).toBeTruthy();
  });

  it("adds a chevron to custom render elements with Button children", () => {
    render(
      <Button nativeButton={false} render={<a href="#docs" />} showChevron>
        Docs
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Docs" });
    expect(button.tagName).toBe("A");
    expect(button.querySelector(".dn-base-ui-button-chevron")).toBeTruthy();
  });
  it.each([true, false])(
    "prevents pointer and keyboard activation while working with nativeButton=%s",
    async (nativeButton) => {
      const onClick = vi.fn();
      const user = userEvent.setup();
      render(
        <Button
          working
          focusableWhenDisabled
          nativeButton={nativeButton}
          render={nativeButton ? undefined : <a href="#docs" />}
          onClick={onClick}
        >
          Save changes
        </Button>,
      );
      const control = screen.getByRole("button", { name: "Save changes" });
      expect(control.hasAttribute("data-disabled")).toBe(true);
      expect(control.getAttribute("aria-busy")).toBe("true");
      await user.click(control);
      control.focus();
      await user.keyboard("{Enter} ");
      expect(onClick).not.toHaveBeenCalled();
    },
  );

  it("prepends a decorative spinner before the existing content", () => {
    render(
      <Button working size="sm">
        <svg aria-hidden="true" />
        Save changes
      </Button>,
    );
    const control = screen.getByRole("button", { name: "Save changes" });
    expect(control.firstElementChild?.className).toContain(
      "dn-base-ui-spinner",
    );
    expect(control.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
    expect(control.querySelector("svg")).toBeTruthy();
    expect(control.getAttribute("data-dn-size")).toBe("sm");
    expect(control.firstElementChild?.hasAttribute("data-dn-size")).toBe(false);
  });

  it.each(["sm", "full"] as const)(
    "replaces square button content while working with radius=%s and preserves its name",
    (radius) => {
      render(
        <Button working square radius={radius}>
          <svg aria-hidden="true" />
          Save changes
        </Button>,
      );
      const control = screen.getByRole("button", { name: "Save changes" });
      expect(control.style.aspectRatio).toBe("1 / 1");
      expect(control.style.width).toBe("var(--dn-size-current-height)");
      expect(screen.getByText("Save changes").className).toBe(
        "dn-base-ui-button-working-content",
      );
      expect(control.querySelectorAll(".dn-base-ui-spinner")).toHaveLength(1);
    },
  );

  it("restores normal content and interaction after working ends unless disabled", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    const { rerender } = render(
      <Button working onClick={onClick}>
        Save
      </Button>,
    );
    const control = screen.getByRole("button", { name: "Save" });
    rerender(
      <Button working={false} onClick={onClick}>
        Save
      </Button>,
    );
    expect(control.hasAttribute("aria-busy")).toBe(false);
    expect(control.querySelector(".dn-base-ui-spinner")).toBeNull();
    await user.click(control);
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <Button disabled working={false} onClick={onClick}>
        Save
      </Button>,
    );
    await user.click(control);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(control.hasAttribute("disabled")).toBe(true);
  });

  it.each([true, false])(
    "prevents clicks on disabled controls with nativeButton=%s",
    async (nativeButton) => {
      const onClick = vi.fn();
      const user = userEvent.setup();
      render(
        <Button
          disabled
          nativeButton={nativeButton}
          render={nativeButton ? undefined : <a href="#docs" />}
          onClick={onClick}
        >
          Disabled action
        </Button>,
      );
      const control = screen.getByRole("button", { name: "Disabled action" });
      expect(control.hasAttribute("data-disabled")).toBe(true);
      if (nativeButton) expect(control.hasAttribute("disabled")).toBe(true);
      else expect(control.getAttribute("aria-disabled")).toBe("true");
      await user.click(control);
      expect(onClick).not.toHaveBeenCalled();
    },
  );

  it("renders Button with Density attributes and click behavior", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Button emphasis="primary" selected size="sm" onClick={onClick}>
        Save
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Save" });
    expect(button.className).toContain("dn-base-ui-button");
    expect(button.hasAttribute("data-dn-clickable")).toBe(true);
    expect(button.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(button.getAttribute("data-dn-radius")).toBe("sm");
    expect(button.getAttribute("data-dn-size")).toBe("sm");
    expect(button.getAttribute("data-selected")).toBe("");

    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("forwards a Radius utility value", () => {
    render(<Button radius="full">Round action</Button>);

    expect(
      screen
        .getByRole("button", { name: "Round action" })
        .getAttribute("data-dn-radius"),
    ).toBe("full");
  });

  it.each(["primary", "secondary", "tertiary"] as const)(
    "accepts %s emphasis with ghost appearance",
    (emphasis) => {
      render(
        <Button appearance="ghost" emphasis={emphasis}>
          More actions
        </Button>,
      );

      expect(
        screen
          .getByRole("button", { name: "More actions" })
          .getAttribute("data-dn-emphasis"),
      ).toBe(emphasis);
    },
  );

  it.each([
    ["filled", "primary"],
    ["filled", "secondary"],
    ["outline", "primary"],
  ] as const)(
    "renders semantic color with %s appearance and %s emphasis",
    (appearance, emphasis) => {
      render(
        <Button color="destructive" appearance={appearance} emphasis={emphasis}>
          Delete
        </Button>,
      );

      const button = screen.getByRole("button", { name: "Delete" });
      expect(button.getAttribute("data-dn-emphasis")).toBe(emphasis);
      expect(button.getAttribute("data-dn-color")).toBe("destructive");
    },
  );

  it("renders warning and success status colors", () => {
    render(
      <>
        <Button color="warning">Warn</Button>
        <Button color="success">Success</Button>
      </>,
    );

    expect(screen.getByRole("button", { name: "Warn" }).dataset.dnColor).toBe(
      "warning",
    );
    expect(
      screen.getByRole("button", { name: "Success" }).dataset.dnColor,
    ).toBe("success");
  });

  it("supports the shared emphasis tiers", () => {
    expectTypeOf<import("./Button").ButtonEmphasis>().toEqualTypeOf<
      "primary" | "secondary" | "tertiary"
    >();
  });

  it("marks a button as a hover reveal target only when configured", () => {
    const { rerender } = render(<Button>More actions</Button>);

    expect(
      screen
        .getByRole("button", { name: "More actions" })
        .hasAttribute("data-dn-reveal-target"),
    ).toBe(false);

    rerender(<Button hoverVisibility="hover">More actions</Button>);

    expect(
      screen
        .getByRole("button", { name: "More actions" })
        .getAttribute("data-dn-reveal-target"),
    ).toBe("hover");
  });

  it("defaults native buttons to type=button and preserves explicit submit buttons", () => {
    render(
      <>
        <Button>Save</Button>
        <Button type="submit">Publish</Button>
      </>,
    );

    expect(
      screen.getByRole("button", { name: "Save" }).getAttribute("type"),
    ).toBe("button");
    expect(
      screen.getByRole("button", { name: "Publish" }).getAttribute("type"),
    ).toBe("submit");
  });

  it.each([
    ["anchor", <a href="#docs">Documentation</a>],
    ["span", <span>Inline action</span>],
    ["div", <div>Block action</div>],
  ] as const)(
    "renders a non-native %s without a button type",
    (_name, renderElement) => {
      render(
        <Button nativeButton={false} render={renderElement}>
          {renderElement.props.children}
        </Button>,
      );

      const control = screen.getByRole("button", {
        name: renderElement.props.children,
      });
      expect(control.tagName.toLowerCase()).toBe(renderElement.type);
      expect(control.hasAttribute("type")).toBe(false);
    },
  );
});
