import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { InfoHover, type InfoHoverProps } from "./InfoHover";

describe("InfoHover", () => {
  it("owns a named, non-submitting info button and inherits size and emphasis", () => {
    render(<InfoHover tooltip="Help text" />);
    const trigger = screen.getByRole("button", { name: "More information" });
    expect(trigger.getAttribute("type")).toBe("button");
    expect(trigger.querySelector("svg circle")).toBeTruthy();
    expect(trigger.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
    expect(trigger.hasAttribute("data-dn-size")).toBe(false);
    expect(trigger.hasAttribute("data-dn-emphasis")).toBe(false);
  });

  it.each(["tooltip", "popover"] as const)(
    "keeps fixed low trigger padding independent from %s content padding",
    async (mode) => {
      expectTypeOf<
        "triggerPadding" extends keyof InfoHoverProps ? true : false
      >().toEqualTypeOf<false>();
      const content =
        mode === "tooltip"
          ? { tooltip: "Help text" }
          : { popover: "Help text" };
      const { rerender } = render(<InfoHover {...content} open padding="lg" />);
      const trigger = screen.getByRole("button", { name: "More information" });
      expect(trigger.getAttribute("data-dn-padding")).toBe("md");
      expect(trigger.querySelector(".dn-icon-button-content svg")).toBeTruthy();
      let popup = (await screen.findByText("Help text")).closest(
        `.dn-base-ui-${mode}-popup`,
      )!;
      expect(popup.getAttribute("data-dn-padding")).toBe("lg");
      const legacyProps = {
        triggerPadding: true,
        "aria-label": "More information",
      };
      rerender(<InfoHover {...content} {...legacyProps} open padding="none" />);
      expect(trigger.getAttribute("data-dn-padding")).toBe("md");
      expect(trigger.classList.contains("dn-base-ui-info-hover")).toBe(true);
      popup = (await screen.findByText("Help text")).closest(
        `.dn-base-ui-${mode}-popup`,
      )!;
      expect(popup.getAttribute("data-dn-padding")).toBe("none");
    },
  );

  it("preserves inherited emphasis and permits a local tier override", () => {
    const { container } = render(
      <div data-dn-emphasis="tertiary">
        <InfoHover tooltip="Inherited" aria-label="Inherited" />
        <InfoHover
          tooltip="Explicit tertiary"
          aria-label="Explicit tertiary"
          emphasis="tertiary"
        />
        <InfoHover
          tooltip="Override"
          aria-label="Override"
          emphasis="primary"
        />
      </div>,
    );
    const inherited = screen.getByRole("button", { name: "Inherited" });
    expect(inherited.hasAttribute("data-dn-emphasis")).toBe(false);
    expect(inherited.closest('[data-dn-emphasis="tertiary"]')).toBe(
      container.firstElementChild,
    );
    expect(
      screen
        .getByRole("button", { name: "Explicit tertiary" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("tertiary");
    expect(
      screen
        .getByRole("button", { name: "Override" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("primary");
  });

  it("opens its tooltip immediately on focus and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<InfoHover tooltip="Help text" hoverDelay={60_000} />);
    await user.tab();
    expect(await screen.findByRole("tooltip")).toBeTruthy();
    expect(screen.getByRole("button").getAttribute("aria-describedby")).toBe(
      screen.getByRole("tooltip").id,
    );
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Help text")).toBeNull());
  });

  it.each([
    [undefined, 0],
    [100, 100],
  ] as const)(
    "uses the tooltip hover delay %s",
    async (hoverDelay, duration) => {
      vi.useFakeTimers();
      try {
        render(<InfoHover tooltip="Help text" hoverDelay={hoverDelay} />);
        const trigger = screen.getByRole("button");
        fireEvent.pointerOver(trigger, { pointerType: "mouse" });
        fireEvent.mouseOver(trigger);
        fireEvent.mouseEnter(trigger);
        fireEvent.mouseMove(trigger);
        if (duration > 0) {
          await act(() => vi.advanceTimersByTimeAsync(duration - 1));
          expect(screen.queryByText("Help text")).toBeNull();
          await act(() => vi.advanceTimersByTimeAsync(1));
        } else {
          await act(() => vi.advanceTimersByTimeAsync(0));
        }
        expect(screen.getByText("Help text")).toBeTruthy();
      } finally {
        vi.useRealTimers();
      }
    },
  );

  it("opens richer content on activation rather than hover and dismisses on Escape", async () => {
    const user = userEvent.setup();
    render(
      <InfoHover
        aria-label="About retention"
        popover={<a href="#retention">Read retention policy</a>}
        title="Retention"
      />,
    );
    const trigger = screen.getByRole("button", { name: "About retention" });
    await user.hover(trigger);
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(trigger);
    expect(
      await screen.findByRole("dialog", { name: "Retention" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Read retention policy" }),
    ).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("supports controlled popover state and native keyboard activation", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <InfoHover popover="Details" open={false} onOpenChange={onOpenChange} />,
    );
    await user.tab();
    await user.keyboard("[Space]");
    expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
    expect(screen.queryByText("Details")).toBeNull();
    rerender(<InfoHover popover="Details" open onOpenChange={onOpenChange} />);
    expect(await screen.findByText("Details")).toBeTruthy();
  });

  it("names an untitled popover and applies local trigger presentation", async () => {
    const user = userEvent.setup();
    render(
      <InfoHover
        aria-label="About billing"
        popover="Details"
        size="sm"
        emphasis="tertiary"
        className="custom-info"
      />,
    );
    const trigger = screen.getByRole("button", { name: "About billing" });
    expect(trigger.getAttribute("data-dn-size")).toBe("sm");
    expect(trigger.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(trigger.classList.contains("custom-info")).toBe(true);
    await user.click(trigger);
    expect(
      await screen.findByRole("dialog", { name: "About billing" }),
    ).toBeTruthy();
  });

  it("requires exactly one overlay content mode", () => {
    expectTypeOf<{
      tooltip: string;
      popover: string;
    }>().not.toExtend<InfoHoverProps>();
    expectTypeOf<{}>().not.toExtend<InfoHoverProps>();
    expectTypeOf<{
      popover: string;
      hoverDelay: number;
    }>().not.toExtend<InfoHoverProps>();
  });
});
