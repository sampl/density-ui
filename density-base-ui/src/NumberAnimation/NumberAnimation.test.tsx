import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { NumberAnimation } from "./NumberAnimation";

describe("NumberAnimation", () => {
  it("renders the supplied value without animation by default", () => {
    const { container } = render(<NumberAnimation value={42} />);

    expect(container.textContent).toBe("42");
  });

  it("replays an enabled animation only when animationKey changes", () => {
    const { container, rerender } = render(
      <NumberAnimation animate animationKey={0} value={42} />,
    );

    expect(container.textContent).toBe("0");

    rerender(<NumberAnimation animate animationKey={0} value={75} />);

    expect(container.textContent).toBe("75");

    rerender(<NumberAnimation animate animationKey={1} value={75} />);

    expect(container.textContent).toBe("0");
  });
});
