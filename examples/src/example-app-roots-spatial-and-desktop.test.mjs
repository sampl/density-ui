// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { getExampleById } from "./examples";

vi.mock("./PlantingTractor3D", () => ({ default: () => null }));

afterEach(cleanup);

test.each([
  ["web-browser", "Web browser example", "window", "-1"],
  ["onboarding-wizard", "Onboarding wizard example", "flex"],
  ["saas-login", "SaaS login example", "flex"],
  ["mars-rover", "Mars rover example", "flex"],
  ["transit-operations", "Transit operations example", "flex"],
  ["agriculture-planting", "Planting console example", "flex"],
  ["map-explorer", "Map explorer example", "grid"],
  ["design-editor", "Design editor example", "flex"],
  ["video-editor", "Video editor example", "window"],
])(
  "%s mounts a single host-sized app root",
  (id, label, layout, depth = "0") => {
    const { component: Example } = getExampleById(id);
    const { container } = render(createElement(Example));
    expect(container.children).toHaveLength(1);
    const root = container.firstElementChild;
    expect(root.getAttribute("aria-label")).toBe(label);
    expect(root.classList.contains("example-app-root")).toBe(true);
    expect(root.dataset.dnDepth).toBe(depth);
    expect(root.style.aspectRatio).toBe("");
    expect(root.style.height).toBe("");
    if (layout === "window") {
      expect(root.classList.contains("dn-base-ui-window")).toBe(true);
    } else {
      expect(root.dataset.dnLayout).toBe(layout);
    }
  },
);
