// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import SaasLoginExample from "./SaasLoginExample";
import { getExampleById, getPublicExampleById } from "../../examples";

if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

test("the SaaS login example is available only in the internal catalog", () => {
  expect(getExampleById("saas-login")?.component).toBe(SaasLoginExample);
  expect(getPublicExampleById("saas-login")).toBeUndefined();
});

test("shows login methods, account links, and a fixed workspace preview", async () => {
  const user = userEvent.setup();
  render(<SaasLoginExample />);

  const logo = screen.getByRole("img", { name: "Northstar" });
  expect(logo.querySelector("path")?.getAttribute("d")).toBe(
    "M2 12 12 2h10L12 12H2Zm0 10 10-10h10L12 22H2Z",
  );
  expect(screen.queryByText("Northstar")).toBeNull();

  const login = screen.getByRole("form", { name: "Welcome back" });
  expect(
    within(login).queryByText("Log into your Northstar account"),
  ).toBeNull();
  const email = within(login).getByRole("textbox", { name: "Email" });
  const password = within(login).getByLabelText("Password");
  expect(email.getAttribute("type")).toBe("email");
  expect(email.getAttribute("autocomplete")).toBe("username");
  expect(password.getAttribute("type")).toBe("password");
  expect(password.getAttribute("autocomplete")).toBe("current-password");
  expect(email.hasAttribute("readonly")).toBe(true);
  expect(password.hasAttribute("readonly")).toBe(true);

  await user.click(within(login).getByRole("button", { name: "Log in" }));
  for (const provider of ["Google", "Microsoft", "Facebook", "GitHub"]) {
    const button = within(login).getByRole("button", {
      name: `Continue with ${provider}`,
    });
    expect(button.querySelector('svg[aria-hidden="true"] path')).toBeTruthy();
  }

  const sso = within(login).getByRole("button", { name: "Log in with SSO" });
  expect(sso.querySelector("svg")).toBeNull();

  for (const name of ["Forgot password?", "Create account"]) {
    expect(within(login).getByRole("link", { name })).toBeTruthy();
  }

  expect(within(login).queryByText("New around here?")).toBeNull();
  const footer = screen.getByRole("contentinfo");
  for (const name of ["Privacy", "Terms"]) {
    expect(within(footer).getByRole("link", { name })).toBeTruthy();
  }

  const preview = screen.getByRole("region", {
    name: "Track, manage, and provision new resources",
  });
  expect(
    within(preview).getByRole("img", {
      name: "Active workspaces over 12 days in June",
    }),
  ).toBeTruthy();
  expect(within(preview).queryByText("Active workspaces")).toBeNull();
  expect(within(preview).queryByText("Jun 1–12")).toBeNull();
  expect(
    within(preview).getByRole("heading", {
      name: "Track, manage, and provision new resources",
      level: 2,
    }),
  ).toBeTruthy();
  expect(within(preview).queryByText(/We make it easy/)).toBeNull();
  expect(within(preview).queryByText("Demo data")).toBeNull();
  expect(within(preview).queryByRole("table")).toBeNull();

  const pagination = within(preview).getByRole("navigation", {
    name: "Pagination",
  });
  await user.click(
    within(pagination).getByRole("button", { name: "Next page" }),
  );
  expect(
    within(pagination)
      .getByRole("button", { name: "1" })
      .getAttribute("aria-current"),
  ).toBe("page");
});
