// @vitest-environment jsdom
// cspell:ignore frameloop
import "../../../../src/react/test/setup";
import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import type { CanvasProps } from "@react-three/fiber";
import { BoxGeometry, Group, Mesh, ShadowMaterial } from "three";
import PlantingTractor3D, { createTractorModel } from "./PlantingTractor3D";

const capture = vi.hoisted(() => ({
  settings: {} as CanvasProps,
  fail: false,
}));
vi.mock("@react-three/fiber", () => ({
  Canvas: (props: CanvasProps) => {
    if (capture.fail) throw new Error("WebGL context unavailable");
    capture.settings = props;
    return <canvas aria-label="Static WebGL surface" />;
  },
}));

test("fixed 3D marker uses a transparent, shadowed orthographic render without animation", () => {
  render(<PlantingTractor3D />);
  expect(
    screen.getByRole("img", { name: "3D tractor, top-down view" }),
  ).toBeTruthy();
  expect(capture.settings.orthographic).toBe(true);
  expect(capture.settings.resize).toEqual({ offsetSize: true });
  expect(capture.settings.frameloop).toBe("demand");
  expect(capture.settings.shadows).toBe("percentage");
  expect(capture.settings.gl).toEqual({ alpha: true, antialias: true });
  expect(capture.settings.camera).toMatchObject({
    position: [0, 16, 0],
    up: [0, 0, -1],
    left: -3.6,
    right: 3.6,
    top: 4.4,
    bottom: -4.4,
  });
});

test("tractor has volumetric body and cab, four treaded wheel assemblies, and a shadow receiver", () => {
  const model = createTractorModel();
  const body = model.getObjectByName("Engine hood") as Mesh<BoxGeometry>;
  expect(body.geometry.parameters.height).toBeGreaterThan(0);
  expect(body.castShadow).toBe(true);
  const cab = model.getObjectByName("Cab glazing") as Mesh;
  expect(cab.isMesh).toBe(true);
  for (const name of [
    "Front left wheel",
    "Front right wheel",
    "Rear left wheel",
    "Rear right wheel",
  ]) {
    const wheel = model.getObjectByName(name) as Group;
    expect(wheel.isGroup).toBe(true);
    expect(wheel.rotation.z).toBe(Math.PI / 2);
    expect(wheel.children).toHaveLength(18);
    expect((wheel.children[0] as Mesh).geometry.type).toBe("CylinderGeometry");
  }
  const receiver = model.getObjectByName("Transparent shadow receiver") as Mesh;
  expect(receiver.receiveShadow).toBe(true);
  expect(receiver.material).toBeInstanceOf(ShadowMaterial);
});

test("a failed WebGL renderer leaves the example visible with a local fallback", () => {
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  capture.fail = true;
  try {
    render(<PlantingTractor3D />);
    expect(screen.getByText("3D view unavailable")).toBeTruthy();
    expect(
      screen.getByRole("img", { name: "3D tractor, top-down view" }),
    ).toBeTruthy();
  } finally {
    capture.fail = false;
    consoleError.mockRestore();
  }
});
