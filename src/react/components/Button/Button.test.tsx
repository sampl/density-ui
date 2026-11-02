import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../../index";

describe("Button", () => {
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

  it.each(["ghost-primary", "ghost-secondary", "ghost-tertiary"] as const)(
    "accepts the %s ghost emphasis",
    (emphasis) => {
      render(<Button emphasis={emphasis}>More actions</Button>);

      expect(
        screen
          .getByRole("button", { name: "More actions" })
          .getAttribute("data-dn-emphasis"),
      ).toBe(emphasis);
    },
  );

  it.each(["primary", "secondary", "outline", "ghost-primary"] as const)(
    "renders semantic color independently from %s emphasis",
    (emphasis) => {
      render(
        <Button color="destructive" emphasis={emphasis}>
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

  it("rejects the removed ghost emphasis", () => {
    type GhostIsSupported =
      "ghost" extends import("../../../core/index.ts").DensityEmphasis
        ? true
        : false;
    const ghostIsSupported: GhostIsSupported = false;

    expect(ghostIsSupported).toBe(false);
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
