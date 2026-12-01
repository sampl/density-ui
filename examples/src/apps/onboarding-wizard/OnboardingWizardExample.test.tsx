// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import OnboardingWizardExample from "./OnboardingWizardExample";

test("the workspace form is raised above the page", () => {
  render(<OnboardingWizardExample />);
  expect(screen.getByRole("form").getAttribute("data-dn-depth")).toBe("1");
});

test("workspace goals toggle independently with pointer and keyboard", async () => {
  const user = userEvent.setup();
  render(<OnboardingWizardExample />);
  const goals = within(screen.getByRole("group", { name: "Workspace goals" }));
  const projects = goals.getByRole("checkbox", { name: "Manage projects" });
  const knowledge = goals.getByRole("checkbox", { name: "Share knowledge" });
  const teamGoals = goals.getByRole("checkbox", { name: "Track team goals" });

  expect(projects.getAttribute("aria-checked")).toBe("true");
  expect(knowledge.getAttribute("aria-checked")).toBe("true");
  expect(teamGoals.getAttribute("aria-checked")).toBe("false");

  await user.click(projects);
  expect(projects.getAttribute("aria-checked")).toBe("false");
  expect(knowledge.getAttribute("aria-checked")).toBe("true");

  await user.click(teamGoals);
  expect(teamGoals.getAttribute("aria-checked")).toBe("true");
  teamGoals.focus();
  await user.keyboard(" ");
  expect(teamGoals.getAttribute("aria-checked")).toBe("false");

  await user.click(projects);
  expect(projects.getAttribute("aria-checked")).toBe("true");
  expect(knowledge.getAttribute("aria-checked")).toBe("true");
});
