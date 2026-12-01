// @vitest-environment jsdom
// cspell:ignore antialias frameloop
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import type { CanvasProps } from "@react-three/fiber";
import MarsRoverArm3D from "./MarsRoverArm3D";

const capture = vi.hoisted(() => ({
  settings: {} as CanvasProps,
  fail: false,
}));

vi.mock("@react-three/fiber", () => ({
  Canvas: (props: CanvasProps) => {
    if (capture.fail) throw new Error("WebGL context unavailable");
    capture.settings = props;
    return <canvas aria-label="WebGL surface" />;
  },
}));

test("shows the travel pose with a transparent, on-demand 3D canvas", () => {
  render(<MarsRoverArm3D />);

  const arm = screen.getByRole("img", { name: "Robotic arm in travel pose" });
  expect(within(arm).getByLabelText("WebGL surface")).toBeTruthy();
  expect(capture.settings.frameloop).toBe("demand");
  expect(capture.settings.gl).toEqual({ alpha: true, antialias: true });
});

test("keeps the arm panel readable when WebGL is unavailable", () => {
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  capture.fail = true;
  try {
    render(<MarsRoverArm3D />);

    const arm = screen.getByRole("img", { name: "Robotic arm in travel pose" });
    expect(within(arm).getByText("3D view unavailable")).toBeTruthy();
  } finally {
    capture.fail = false;
    consoleError.mockRestore();
  }
});
