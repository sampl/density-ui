import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Heatmap } from "../../index";

describe("Heatmap", () => {
  it("positions square marks and scales their opacity against the highest value", () => {
    render(
      <Heatmap
        aria-label="Study activity"
        data={[
          { row: 0, column: 0, label: "Monday", value: 0 },
          { row: 1, column: 0, label: "Tuesday", value: 2 },
          {
            row: 1,
            column: 1,
            label: "Next Tuesday",
            value: 8,
            color: "warning",
          },
        ]}
        color="chart-3"
        height={80}
      />,
    );

    const chart = screen.getByRole("img", { name: "Study activity" });
    const monday = screen.getByRole("img", { name: "Monday: 0" });
    const tuesday = screen.getByRole("img", { name: "Tuesday: 2" });
    const nextTuesday = screen.getByRole("img", { name: "Next Tuesday: 8" });
    expect(chart.querySelectorAll("[data-dn-chart-mark]")).toHaveLength(3);
    expect(monday.getAttribute("width")).toBe(monday.getAttribute("height"));
    expect(monday.getAttribute("x")).toBe(tuesday.getAttribute("x"));
    expect(tuesday.getAttribute("y")).toBe(nextTuesday.getAttribute("y"));
    expect(monday.getAttribute("y")).not.toBe(tuesday.getAttribute("y"));
    expect(tuesday.getAttribute("x")).not.toBe(nextTuesday.getAttribute("x"));
    expect(monday.getAttribute("fill-opacity")).toBe("0");
    expect(tuesday.getAttribute("fill-opacity")).toBe("0.25");
    expect(nextTuesday.getAttribute("fill-opacity")).toBe("1");
    expect(tuesday.getAttribute("data-dn-chart-color")).toBeNull();
    expect(nextTuesday.getAttribute("data-dn-chart-color")).toBe("warning");

    fireEvent.focus(tuesday);
    expect(screen.getByRole("status").textContent).toContain("Tuesday");
    fireEvent.blur(tuesday);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("accepts an explicit maximum to compare different heatmaps on the same scale", () => {
    render(
      <Heatmap
        aria-label="Study activity"
        data={[{ row: 0, column: 0, value: 2 }]}
        maxValue={8}
      />,
    );

    expect(
      screen
        .getByRole("img", { name: "Row 1, column 1: 2" })
        .getAttribute("fill-opacity"),
    ).toBe("0.25");
  });

  it.each([false, true])(
    "scales the whole grid, squares, and gaps together (spark=%s)",
    (spark) => {
      const data = Array.from({ length: 98 }, (_, index) => ({
        row: index % 7,
        column: Math.floor(index / 7),
        value: 1,
      }));
      const { rerender } = render(
        <Heatmap
          aria-label="Study activity"
          data={data}
          size="sm"
          spark={spark}
        />,
      );
      const chart = screen.getByRole("img", { name: "Study activity" });
      const [first, nextRow, , , , , , nextColumn] = chart.querySelectorAll(
        '[data-dn-chart-mark="heatmap"]',
      );
      const last = screen.getByRole("img", { name: "Row 7, column 14: 1" });
      const getGeometry = () => {
        const x = Number(first.getAttribute("x"));
        const y = Number(first.getAttribute("y"));
        const side = Number(first.getAttribute("width"));
        return {
          width: Number(last.getAttribute("x")) + side - x,
          height: Number(last.getAttribute("y")) + side - y,
          horizontalGap: Number(nextColumn.getAttribute("x")) - x - side,
          verticalGap: Number(nextRow.getAttribute("y")) - y - side,
          side,
        };
      };

      const small = getGeometry();
      rerender(
        <Heatmap
          aria-label="Study activity"
          data={data}
          size="3xl"
          spark={spark}
        />,
      );
      const large = getGeometry();
      const scale = large.side / small.side;
      expect(scale).toBeGreaterThan(1);
      expect(small.horizontalGap).toBeGreaterThan(0);
      expect(small.verticalGap).toBeGreaterThan(0);
      expect(large.width).toBeCloseTo(small.width * scale);
      expect(large.height).toBeCloseTo(small.height * scale);
      expect(large.horizontalGap).toBeCloseTo(small.horizontalGap * scale);
      expect(large.verticalGap).toBeCloseTo(small.verticalGap * scale);
      expect(first.getAttribute("width")).toBe(first.getAttribute("height"));
    },
  );

  it("shows chart feedback for missing or invalid data", () => {
    const { rerender } = render(<Heatmap aria-label="Activity" data={[]} />);
    expect(screen.getByRole("status").textContent).toBe("No data available.");

    rerender(
      <Heatmap
        aria-label="Activity"
        data={[{ row: 0, column: -1, value: 1 }]}
      />,
    );
    expect(screen.getByRole("status").textContent).toBe(
      "Chart data is invalid.",
    );
  });
});
