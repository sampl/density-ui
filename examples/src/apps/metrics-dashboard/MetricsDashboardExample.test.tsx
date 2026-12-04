// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import MetricsDashboardExample from "./MetricsDashboardExample";

test("the dashboard shows 20 alerts and 22 service records", () => {
  render(<MetricsDashboardExample />);

  const alerts = screen.getByRole("list", { name: "Alert stream" });
  expect(within(alerts).getAllByRole("listitem")).toHaveLength(20);
  expect(alerts.closest(".dn-base-ui-scroll-area-viewport")).toBeTruthy();

  const services = screen.getByRole("table");
  const [, ...serviceRows] = within(services).getAllByRole("row");
  expect(serviceRows).toHaveLength(22);
  expect(services.closest(".dn-base-ui-scroll-area-viewport")).toBeTruthy();
});

test("the request and latency time ranges select independently", () => {
  render(<MetricsDashboardExample />);
  const requests = within(screen.getByLabelText("Requests time range"));
  const latency = within(screen.getByLabelText("P95 latency time range"));
  const next = requests
    .getAllByRole("button")
    .find((item) => item.textContent !== "5h")!;

  fireEvent.click(next);

  expect(next.getAttribute("aria-pressed")).toBe("true");
  expect(
    latency.getByRole("button", { name: "5h" }).getAttribute("aria-pressed"),
  ).toBe("true");
});

test("the toolbar uses icon-only refresh, search adornment, and a yellow error action", () => {
  render(<MetricsDashboardExample />);
  const toolbar = within(screen.getByLabelText("Dashboard toolbar"));
  const refresh = toolbar.getByRole("button", { name: "Refresh" });
  expect(refresh.textContent).toBe("");
  expect(refresh.hasAttribute("data-dn-button-square")).toBe(true);
  expect(refresh.querySelector(".lucide-refresh-cw")).toBeTruthy();
  const search = toolbar.getByRole("textbox", { name: "Query" });
  expect(
    search
      .closest(".dn-base-ui-input-frame")
      ?.querySelector(".dn-base-ui-input-frame-slot .lucide-search"),
  ).toBeTruthy();
  expect(
    toolbar
      .getByRole("button", { name: "Errors" })
      .getAttribute("data-dn-color"),
  ).toBe("yellow");
});

test("network and disk metrics share their card without an intervening divider", () => {
  render(<MetricsDashboardExample />);
  const resources = within(screen.getByLabelText("Network and disk metrics"));
  const network = resources.getByRole("meter", { name: "Network utilization" });
  expect(network).toBeTruthy();
  expect(
    network.querySelector("[data-dn-meter-fill]")?.getAttribute("style"),
  ).toContain("var(--dn-color-yellow)");
  expect(resources.getByRole("meter", { name: "Disk storage" })).toBeTruthy();
  expect(resources.queryByRole("separator")).toBeNull();
});
