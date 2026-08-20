import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TextAnimation } from "./TextAnimation";

describe("TextAnimation", () => {
  it("renders static text without animation by default", () => {
    const { container } = render(<TextAnimation text="First, second" />);

    expect(container.textContent).toBe("First, second");
    expect(container.querySelectorAll("span")).toHaveLength(0);
  });

  it("keeps commas with their text parts when animating", () => {
    const { container } = render(
      <TextAnimation animate text="First, second, third" />,
    );

    expect(container.textContent).toBe("First, second, third");
    expect(container.querySelectorAll("span")).toHaveLength(3);
  });

  it("keeps whitespace after commas with the following animated text part", () => {
    const { container } = render(
      <TextAnimation animate text={"First,  second,\tthird"} />,
    );

    const textParts = Array.from(container.querySelectorAll("span")).map(
      (textPart) => textPart.textContent,
    );

    expect(textParts).toEqual(["First,", "  second,", "\tthird"]);
    expect(container.textContent).toBe("First,  second,\tthird");
  });

  it("replays an enabled animation only when animationKey changes", () => {
    const { container, rerender } = render(
      <TextAnimation animate animationKey={0} text="First, second" />,
    );

    const initialTextPart = container.querySelector("span");

    rerender(<TextAnimation animate animationKey={0} text="Updated text" />);

    expect(container.textContent).toBe("Updated text");
    expect(container.querySelectorAll("span")).toHaveLength(0);

    rerender(<TextAnimation animate animationKey={1} text="Updated, text" />);

    expect(container.querySelectorAll("span")).toHaveLength(2);
    expect(container.querySelector("span")).not.toBe(initialTextPart);
  });
});
