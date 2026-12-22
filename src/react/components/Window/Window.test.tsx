import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import * as Density from "../../index";
import { Window } from "../../index";

describe("Window", () => {
  it("keeps native props and refs on the outer surface without default chrome", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Window
        ref={ref}
        aria-label="App preview"
        role="region"
        className="custom"
        style={{ width: "320px" }}
      >
        Preview
      </Window>,
    );
    const root = screen.getByRole("region", { name: "App preview" });
    expect(ref.current).toBe(root);
    expect(root.className).toContain("custom");
    expect(root.style.width).toBe("320px");
    expect(root.getAttribute("data-dn-depth")).toBe("0");
    expect(root.getAttribute("data-dn-border")).toBe("border");
    expect(root.getAttribute("data-dn-padding")).toBe("md");
    expect(screen.queryByRole("button")).toBeNull();
    expect(root.querySelector(".dn-base-ui-window-header")).toBeNull();
  });

  it("applies padding to the body and border and depth only to the outer surface", () => {
    const { rerender } = render(
      <Window border="none" depth={2}>
        <span>Body</span>
      </Window>,
    );
    const body = screen.getByText("Body").parentElement!;
    const root = body.parentElement!;
    expect(root.getAttribute("data-dn-border")).toBe("none");
    expect(root.getAttribute("data-dn-depth")).toBe("2");
    expect(body.getAttribute("data-dn-layout")).toBe("flex");
    expect(body.getAttribute("data-dn-depth")).toBeNull();
    expect(body.getAttribute("data-dn-border")).toBeNull();
    expect(body.getAttribute("data-dn-padding")).toBe("md");
    rerender(
      <Window padding="none">
        <span>Body</span>
      </Window>,
    );
    expect(
      screen
        .getByText("Body")
        .closest(".dn-base-ui-window")
        ?.getAttribute("data-dn-padding"),
    ).toBe("none");
  });

  it("renders independent arbitrary header content without operating-system controls", () => {
    render(
      <Window header={<button>Search</button>} padding="none">
        Body
      </Window>,
    );
    expect(
      screen
        .getByRole("button", { name: "Search" })
        .closest(".dn-base-ui-window-header"),
    ).not.toBeNull();
    expect(screen.queryByRole("group", { name: "Window controls" })).toBeNull();
    expect(
      screen.getByText("Body").closest(".dn-base-ui-window-body"),
    ).not.toBeNull();
  });

  it.each(["mac", "windows", "none"] as const)(
    "keeps %s controls outside the scrolling toolbar and preserves tab order",
    (osControls) => {
      const { rerender } = render(
        <Window
          osControls={osControls}
          headerStart={<button>Back</button>}
          headerCenter={<button>Play</button>}
          headerEnd={<button>Help</button>}
        />,
      );
      const toolbar = screen.getByRole("group", { name: "Window toolbar" });
      expect(
        Array.from(
          toolbar.querySelectorAll("button"),
          (button) => button.textContent,
        ),
      ).toEqual(["Back", "Play", "Help"]);
      const controls = screen.queryByRole("group", { name: "Window controls" });
      if (osControls === "none") expect(controls).toBeNull();
      else
        expect(
          osControls === "mac"
            ? toolbar.previousElementSibling
            : toolbar.nextElementSibling,
        ).toBe(controls);
      rerender(
        <Window osControls={osControls} headerCenter={<button>Play</button>} />,
      );
      expect(toolbar.textContent).toBe("Play");
      rerender(<Window headerEnd="Help" />);
      expect(toolbar.textContent).toBe("Help");
    },
  );

  it("rejects mixing legacy and slotted headers", () => {
    // @ts-expect-error A window has a single header layout.
    const mixed: Density.WindowProps = {
      header: "Legacy",
      headerStart: "Back",
    };
    expect(mixed.header).toBe("Legacy");
  });

  it("renders mac controls before header content and reports each action", () => {
    const onClose = vi.fn();
    const onMinimize = vi.fn();
    const onZoom = vi.fn();
    render(
      <Window
        osControls="mac"
        trafficLightsColor="gray"
        onClose={onClose}
        onMinimize={onMinimize}
        onZoom={onZoom}
        closeLabel="Close preview"
        minimizeLabel="Minimize preview"
        zoomLabel="Zoom preview"
        header={<span>Header</span>}
      />,
    );
    const controls = screen.getByRole("group", { name: "Window controls" });
    expect(controls.getAttribute("data-dn-mac-traffic-lights-variant")).toBe(
      "gray",
    );
    expect(controls.nextElementSibling).toContain(screen.getByText("Header"));
    for (const label of ["Close preview", "Minimize preview", "Zoom preview"])
      fireEvent.click(screen.getByRole("button", { name: label }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onMinimize).toHaveBeenCalledTimes(1);
    expect(onZoom).toHaveBeenCalledTimes(1);
  });

  it("places Windows controls after header content and leaves maximize state controlled", () => {
    const onMaximize = vi.fn();
    const onClose = vi.fn();
    const onMinimize = vi.fn();
    const { rerender } = render(
      <Window
        osControls="windows"
        header={<span>Header</span>}
        onMaximize={onMaximize}
        onClose={onClose}
        onMinimize={onMinimize}
      />,
    );
    const controls = screen.getByRole("group", { name: "Window controls" });
    expect(controls.previousElementSibling).toContain(
      screen.getByText("Header"),
    );
    expect(
      Array.from(controls.children).map((button) =>
        button.getAttribute("aria-label"),
      ),
    ).toEqual(["Minimize", "Maximize", "Close"]);
    fireEvent.click(screen.getByRole("button", { name: "Maximize" }));
    expect(onMaximize).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: "Restore" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Minimize" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onMinimize).toHaveBeenCalledTimes(1);
    rerender(
      <Window
        osControls="windows"
        maximized
        onMaximize={onMaximize}
        restoreLabel="Restore preview"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Restore preview" }));
    expect(onMaximize).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["color", "16px"],
    ["color", "24px"],
    ["gray", "16px"],
    ["gray", "24px"],
  ] as const)(
    "keeps fixed macOS control geometry for %s controls at root font size %s",
    (color, fontSize) => {
      const styles = document.createElement("style");
      styles.textContent = readFileSync(
        "./src/react/components/Window/Window.css",
        "utf8",
      );
      document.head.append(styles);
      const originalFontSize = document.documentElement.style.fontSize;
      document.documentElement.style.setProperty("font-size", fontSize);
      try {
        render(<Window osControls="mac" trafficLightsColor={color} />);
        expect(
          getComputedStyle(
            screen.getByRole("group", { name: "Window controls" }),
          ).gap,
        ).toBe("9px");
        for (const button of screen.getAllByRole("button")) {
          expect(getComputedStyle(button).width).toBe("14px");
          expect(getComputedStyle(button).height).toBe("14px");
          expect(getComputedStyle(button).flexShrink).toBe("0");
        }
      } finally {
        document.documentElement.style.fontSize = originalFontSize;
        styles.remove();
      }
    },
  );

  it("keeps Windows caption controls at 46 by 32 pixels", () => {
    const styles = document.createElement("style");
    styles.textContent = readFileSync(
      "./src/react/components/Window/Window.css",
      "utf8",
    );
    document.head.append(styles);
    try {
      render(<Window osControls="windows" />);
      for (const button of screen.getAllByRole("button")) {
        expect(getComputedStyle(button).width).toBe("46px");
        expect(getComputedStyle(button).height).toBe("32px");
      }
    } finally {
      styles.remove();
    }
  });

  it("does not expose standalone traffic lights", () => {
    expect("MacTrafficLights" in Density).toBe(false);
  });
});
