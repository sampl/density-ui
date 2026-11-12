// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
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
