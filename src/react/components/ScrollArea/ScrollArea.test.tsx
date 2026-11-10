import { fireEvent, render, waitFor } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ScrollArea, setDensityDebugMode } from "../../index";

describe("ScrollArea", () => {
  it("does not render edge fades by default", () => {
    const { container } = render(<ScrollArea>Scrollable content</ScrollArea>);

    expect(container.querySelector(".dn-base-ui-fade")).toBeNull();
  });

  it.each([
    ["vertical", ["fade-out-top", "fade-out-bottom"]],
    ["horizontal", ["fade-out-left", "fade-out-right"]],
    [
      "both",
      ["fade-out-top", "fade-out-bottom", "fade-out-left", "fade-out-right"],
    ],
  ] as const)(
    "renders decorative fades for %s scrolling",
    (orientation, edges) => {
      const { container } = render(
        <ScrollArea orientation={orientation} showFades fadeDepth={-2}>
          Scrollable content
        </ScrollArea>,
      );

      const fades = [
        ...container.querySelectorAll<HTMLElement>(".dn-base-ui-fade"),
      ];
      expect(fades.map((fade) => fade.dataset.dnFadeDirection)).toEqual(edges);
      for (const fade of fades) {
        expect(fade.getAttribute("aria-hidden")).toBe("true");
        expect(fade.style.getPropertyValue("--dn-fade-color")).toBe(
          "var(--dn-color-depth--2)",
        );
        expect(fade.closest(".dn-base-ui-scroll-area-viewport")).toBeNull();
      }
    },
  );

  it.each(["hover", "none"] as const)(
    "reveals fades only at edges with hidden content in %s mode",
    async (scrollbarVisibility) => {
      const style = document.createElement("style");
      style.textContent = readFileSync(
        "src/react/components/ScrollArea/ScrollArea.css",
        "utf8",
      );
      document.head.append(style);

      try {
        const { container, getByText } = render(
          <ScrollArea
            orientation="both"
            scrollbarVisibility={scrollbarVisibility}
            showFades
          >
            <div>Scrollable content</div>
          </ScrollArea>,
        );
        const viewport = getByText("Scrollable content").closest(
          ".dn-base-ui-scroll-area-viewport",
        ) as HTMLDivElement;
        Object.defineProperties(viewport, {
          clientHeight: { configurable: true, value: 100 },
          clientWidth: { configurable: true, value: 100 },
          getAnimations: { configurable: true, value: () => [] },
          scrollHeight: { configurable: true, value: 400 },
          scrollWidth: { configurable: true, value: 400 },
        });
        const fades = [...container.querySelectorAll(".dn-base-ui-fade")];
        const opacities = () =>
          fades.map((fade) => getComputedStyle(fade).opacity);
        fireEvent.scroll(viewport);
        await waitFor(() => expect(opacities()).toEqual(["0", "1", "0", "1"]));
        expect(viewport.tabIndex).toBe(0);
        if (scrollbarVisibility === "none") {
          expect(
            container.querySelector(
              ".dn-base-ui-scroll-area-scrollbar, .dn-base-ui-scroll-area-corner",
            ),
          ).toBeNull();
        }

        viewport.scrollTop = 150;
        viewport.scrollLeft = 150;
        fireEvent.scroll(viewport);
        await waitFor(() => expect(opacities()).toEqual(["1", "1", "1", "1"]));

        viewport.scrollTop = 300;
        viewport.scrollLeft = 300;
        fireEvent.scroll(viewport);
        await waitFor(() => expect(opacities()).toEqual(["1", "0", "1", "0"]));

        Object.defineProperties(viewport, {
          scrollHeight: { configurable: true, value: 100 },
          scrollWidth: { configurable: true, value: 100 },
        });
        viewport.scrollTop = 0;
        viewport.scrollLeft = 0;
        fireEvent.scroll(viewport);
        await waitFor(() => expect(opacities()).toEqual(["0", "0", "0", "0"]));
      } finally {
        style.remove();
      }
    },
  );

  it("reverses horizontal fade gradients in right-to-left layouts", () => {
    const style = document.createElement("style");
    style.textContent = ["Fade/Fade.css", "ScrollArea/ScrollArea.css"]
      .map((path) => readFileSync(`src/react/components/${path}`, "utf8"))
      .join("\n");
    document.head.append(style);

    try {
      const { container } = render(
        <ScrollArea dir="rtl" orientation="horizontal" showFades>
          Scrollable content
        </ScrollArea>,
      );
      const gradients = container.querySelectorAll(".dn-base-ui-fade-gradient");
      for (const gradient of gradients) {
        expect(getComputedStyle(gradient).transform).toBe("scaleX(-1)");
      }
    } finally {
      style.remove();
    }
  });

  it("hides scrollbars until hover by default", () => {
    const { getByText } = render(<ScrollArea>Scrollable content</ScrollArea>);

    expect(
      getByText("Scrollable content").closest(
        ".dn-base-ui-scroll-area-scrollbar-hover",
      ),
    ).not.toBeNull();
  });

  it("keeps scrollbars visible when requested", () => {
    const { getByText } = render(
      <ScrollArea scrollbarVisibility="always">Scrollable content</ScrollArea>,
    );

    expect(
      getByText("Scrollable content").closest(
        ".dn-base-ui-scroll-area-scrollbar-always",
      ),
    ).not.toBeNull();
  });

  it("outlines both scrollbars only in debug mode", async () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/ScrollArea/ScrollArea.css",
      "utf8",
    );
    document.head.append(style);

    try {
      const { container, getByText } = render(
        <ScrollArea orientation="both" scrollbarVisibility="always">
          <div>Scrollable content</div>
        </ScrollArea>,
      );
      const viewport = getByText("Scrollable content").closest(
        ".dn-base-ui-scroll-area-viewport",
      )!;
      Object.defineProperties(viewport, {
        clientHeight: { configurable: true, value: 100 },
        clientWidth: { configurable: true, value: 100 },
        getAnimations: { configurable: true, value: () => [] },
        scrollHeight: { configurable: true, value: 400 },
        scrollWidth: { configurable: true, value: 400 },
      });
      fireEvent.scroll(viewport);

      const scrollbars = await waitFor(() => {
        const elements = container.querySelectorAll(
          ".dn-base-ui-scroll-area-scrollbar",
        );
        expect(elements).toHaveLength(2);
        return [...elements];
      });
      expect(
        scrollbars.map((bar) => bar.getAttribute("data-orientation")),
      ).toEqual(["vertical", "horizontal"]);
      const outline = "1px solid var(--dn-color-debug)";
      for (const bar of scrollbars) {
        expect(getComputedStyle(bar).outline).not.toBe(outline);
      }
      setDensityDebugMode(true);
      for (const bar of scrollbars) {
        expect(getComputedStyle(bar).outline).toBe(outline);
        expect(getComputedStyle(bar).outlineOffset).toBe("-1px");
      }
      setDensityDebugMode(false);
      for (const bar of scrollbars) {
        expect(getComputedStyle(bar).outline).not.toBe(outline);
      }
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

  it("anchors the viewport to the bottom when requested", async () => {
    const { getByText } = render(
      <ScrollArea scrollAnchor="bottom" showFades>
        <div>Scrollable content</div>
      </ScrollArea>,
    );

    const viewport = getByText("Scrollable content").closest(
      ".dn-base-ui-scroll-area-viewport",
    ) as HTMLDivElement;

    Object.defineProperties(viewport, {
      clientHeight: { configurable: true, value: 100 },
      clientWidth: { configurable: true, value: 100 },
      getAnimations: { configurable: true, value: () => [] },
      scrollHeight: { configurable: true, value: 400 },
      scrollWidth: { configurable: true, value: 100 },
    });

    await waitFor(() => {
      expect(viewport.scrollTop).toBe(400);
    });
    fireEvent.scroll(viewport);
    await waitFor(() => {
      const root = viewport.parentElement!;
      expect(root.hasAttribute("data-overflow-y-start")).toBe(true);
      expect(root.hasAttribute("data-overflow-y-end")).toBe(false);
    });
  });

  it("applies the standalone chevron treatment to the return action", async () => {
    const { getByRole, getByText } = render(
      <ScrollArea showReturnToBottom>
        <div>Scrollable content</div>
      </ScrollArea>,
    );
    const viewport = getByText("Scrollable content").closest(
      ".dn-base-ui-scroll-area-viewport",
    ) as HTMLDivElement;

    Object.defineProperties(viewport, {
      clientHeight: { configurable: true, value: 100 },
      getAnimations: { configurable: true, value: () => [] },
      scrollHeight: { configurable: true, value: 400 },
    });
    fireEvent.scroll(viewport);

    await waitFor(() => {
      expect(
        getByRole("button", { name: "Return to bottom" }).querySelector(
          "svg.dn-supporting-icon",
        ),
      ).not.toBeNull();
    });
  });
});
