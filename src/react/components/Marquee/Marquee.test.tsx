// cspell:ignore unstub
import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Marquee } from "./Marquee";
import { renderToString } from "react-dom/server";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function measureContent(width = 200, viewport = 500) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      return {
        width: this.classList.contains("dn-base-ui-marquee") ? viewport : width,
      } as DOMRect;
    },
  );
}

describe("Marquee", () => {
  it("renders one stationary content sequence before browser measurement", () => {
    const markup = renderToString(<Marquee>Market update</Marquee>);
    expect(markup.match(/Market update/g)).toHaveLength(1);
    expect(markup).toContain('data-moving="false"');
  });

  it("leaves empty content stationary without creating visual repeats", () => {
    measureContent(0);
    const { container } = render(<Marquee>{null}</Marquee>);
    expect(container.firstElementChild?.getAttribute("data-moving")).toBe(
      "false",
    );
    expect(
      container.querySelectorAll('[aria-hidden="true"][inert]'),
    ).toHaveLength(0);
  });
  it("moves a measured content width at the requested pixels per second", () => {
    measureContent();
    const { rerender } = render(
      <Marquee speed={50} aria-label="Market ticker">
        ASTER +1.4%
      </Marquee>,
    );
    const ticker = screen.getByLabelText("Market ticker");
    expect(ticker.style.getPropertyValue("--dn-marquee-duration")).toBe("4s");
    expect(ticker.style.getPropertyValue("--dn-marquee-distance")).toBe(
      "-200px",
    );
    rerender(
      <Marquee speed={100} aria-label="Market ticker">
        ASTER +1.4%
      </Marquee>,
    );
    expect(ticker.style.getPropertyValue("--dn-marquee-duration")).toBe("2s");
  });

  it("fills wide viewports with inaccessible, non-interactive visual repeats", () => {
    measureContent();
    const { container } = render(
      <Marquee>
        <a href="#stock">ASTER</a>
      </Marquee>,
    );
    expect(screen.getAllByRole("link", { name: "ASTER" })).toHaveLength(1);
    const copies = container.querySelectorAll('[aria-hidden="true"][inert]');
    expect(copies).toHaveLength(3);
    expect(
      container.querySelector(".dn-base-ui-marquee")?.getAttribute("tabindex"),
    ).toBe("0");
  });

  it.each([0, -10, NaN, Infinity])(
    "keeps invalid or stopped speed %s static",
    (speed) => {
      measureContent();
      const { container } = render(
        <Marquee speed={speed}>Market update</Marquee>,
      );
      expect(screen.getAllByText("Market update")).toHaveLength(1);
      expect(
        container
          .querySelector(".dn-base-ui-marquee")
          ?.getAttribute("data-moving"),
      ).toBe("false");
    },
  );

  it("recalculates coverage and distance when content or viewport resizes", () => {
    let resize: () => void = () => {};
    const disconnect = vi.fn();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {}
        disconnect = disconnect;
      },
    );
    measureContent(200, 500);
    const { container, unmount } = render(<Marquee>Market update</Marquee>);
    measureContent(400, 300);
    // ResizeObserver delivers after browser layout, independently of React props.
    act(resize);
    expect(
      container.querySelectorAll('[aria-hidden="true"][inert]'),
    ).toHaveLength(1);
    expect(
      (container.firstChild as HTMLElement).style.getPropertyValue(
        "--dn-marquee-distance",
      ),
    ).toBe("-400px");
    unmount();
    expect(disconnect).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
