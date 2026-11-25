import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Alert, Heading, Legend, Timeline, Toast } from "./index";

describe("presentation title pairs", () => {
  it.each(["vertical", "horizontal"] as const)(
    "shares %s title pairs without changing status or heading semantics",
    (textOrientation) => {
      const { container } = render(
        <>
          <Alert
            title="Alert title"
            subtitle="Alert subtitle"
            textOrientation={textOrientation}
            dismissable
            childrenEnd={<button>Retry</button>}
          />
          <Heading
            title={<h2>Heading title</h2>}
            subtitle="Heading subtitle"
            textOrientation={textOrientation}
          />
          <Toast
            title="Toast title"
            subtitle="Toast subtitle"
            textOrientation={textOrientation}
          />
          <Timeline
            textOrientation={textOrientation}
            items={[
              {
                id: "event",
                title: "Timeline title",
                subtitle: "Timeline subtitle",
                meta: "Today",
              },
            ]}
          />
          <Legend
            textOrientation={textOrientation}
            items={[
              {
                color: "success",
                title: "Legend title",
                subtitle: "Legend subtitle",
              },
            ]}
          />
        </>,
      );
      const pairs = container.querySelectorAll("[data-dn-title-pair]");
      expect(pairs).toHaveLength(5);
      for (const pair of pairs) {
        expect(pair.getAttribute("data-dn-orientation")).toBe(textOrientation);
        expect(
          pair.querySelector(":scope > [data-dn-title-pair-title]"),
        ).toBeTruthy();
        expect(
          pair.querySelector(":scope > [data-dn-title-pair-subtitle]"),
        ).toBeTruthy();
      }
      expect(screen.getAllByRole("status")).toHaveLength(2);
      expect(
        screen.getByRole("heading", { level: 2, name: "Heading title" }),
      ).toBeTruthy();
      expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
      expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
      expect(
        screen.getByText("Today").closest("[data-dn-title-pair]"),
      ).toBeNull();
    },
  );
  it("defaults pairs to vertical independently of collection arrangement", () => {
    const { container } = render(
      <>
        <Alert title="Alert" />
        <Heading title="Heading" />
        <Toast title="Toast" />
        <Timeline items={[{ id: "one", title: "Timeline" }]} />
        <Legend
          orientation="horizontal"
          items={[{ color: "success", title: "Legend" }]}
        />
      </>,
    );
    for (const pair of container.querySelectorAll("[data-dn-title-pair]")) {
      expect(pair.getAttribute("data-dn-orientation")).toBe("vertical");
      expect(pair.querySelector("[data-dn-title-pair-subtitle]")).toBeNull();
    }
    expect(container.querySelectorAll("[data-dn-title-pair]")).toHaveLength(5);
  });
});
