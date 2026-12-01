// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { StrictMode } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";
import ExampleBrowser from "./ExampleBrowser";

beforeEach(() => window.history.replaceState(null, "", "/"));

test("the real example picker leaves the IDE and keeps the selected app mounted", async () => {
  const user = userEvent.setup();
  render(
    <StrictMode>
      <ExampleBrowser />
    </StrictMode>,
  );
  expect(screen.getByLabelText("IDE command example")).toBeTruthy();
  await user.click(screen.getByRole("combobox", { name: "Example" }));
  await user.click(
    await screen.findByRole("option", { name: "Employee directory" }),
  );
  await waitFor(() => {
    expect(
      screen.getByRole("region", { name: "Employee directory" }),
    ).toBeTruthy();
    expect(window.location.search).toBe("?example=employee-directory");
  });
  expect(screen.getByLabelText("Employee directory example")).toBeTruthy();
  expect(screen.queryByLabelText("IDE command example")).toBeNull();
});
