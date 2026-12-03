import { readStylesForJsdom } from "../../test/readStyles";
import { render, screen } from "@testing-library/react";
import { createRef, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { Text, ScrollArea, setDensityDebugMode } from "../../index";
import { readFileSync } from "node:fs";

describe("Text", () => {
  it("renders a text presentation span with inherited size by default", () => {
    render(<Text>Queued</Text>);

    const text = screen.getByText("Queued");
    expect(text.classList.contains("dn-base-ui-text")).toBe(true);
    expect(text.tagName).toBe("SPAN");
    expect(text.hasAttribute("data-dn-size")).toBe(false);
    expect(text.hasAttribute("data-dn-text-title")).toBe(false);
  });

  it("forwards semantic elements, refs, native props, and density scopes", () => {
    const textRef = createRef<HTMLHeadingElement>();

    render(
      <Text
        as="h2"
        aria-describedby="queue-description"
        emphasis="secondary"
        id="queue-heading"
        ref={textRef}
        size="lg"
        title
      >
        Queue heading
      </Text>,
    );

    const text = screen.getByRole("heading", {
      name: "Queue heading",
      level: 2,
    });
    expect(textRef.current).toBe(text);
    expect(text.getAttribute("id")).toBe("queue-heading");
    expect(text.getAttribute("aria-describedby")).toBe("queue-description");
    expect(text.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(text.getAttribute("data-dn-size")).toBe("lg");
    expect(text.getAttribute("data-dn-text-title")).toBe("");
  });

  it("marks title text across the medium and semibold title size ranges", () => {
    const { rerender } = render(
      <Text size="md" title>
        Medium title
      </Text>,
    );

    expect(
      screen.getByText("Medium title").getAttribute("data-dn-text-title"),
    ).toBe("");

    rerender(
      <Text size="lg" title>
        Large title
      </Text>,
    );

    expect(
      screen.getByText("Large title").getAttribute("data-dn-text-title"),
    ).toBe("");
  });

  it("selects the theme font family for ordinary and title text", () => {
    const styles = document.createElement("style");
    styles.textContent = [
      "src/core/styles/internal.css",
      "src/react/components/Text/Text.css",
    ]
      .map(readStylesForJsdom)
      .join("\n");
    document.head.append(styles);

    try {
      render(
        <>
          <Text>Default text</Text>
          <Text fontFamily="mono" title>
            Monospace title
          </Text>
          <Text fontFamily="default">Explicit default text</Text>
        </>,
      );

      const defaultText = screen.getByText("Default text");
      const monospaceTitle = screen.getByText("Monospace title");
      const explicitDefaultText = screen.getByText("Explicit default text");
      expect(defaultText.hasAttribute("data-dn-font-family")).toBe(false);
      expect(getComputedStyle(defaultText).fontFamily).toBe(
        "var(--dn-font-family)",
      );
      expect(monospaceTitle.getAttribute("data-dn-font-family")).toBe("mono");
      expect(getComputedStyle(monospaceTitle).fontFamily).toBe(
        "var(--dn-font-family-mono)",
      );
      expect(explicitDefaultText.getAttribute("data-dn-font-family")).toBe(
        "default",
      );
      expect(getComputedStyle(explicitDefaultText).fontFamily).toBe(
        "var(--dn-font-family)",
      );
    } finally {
      styles.remove();
    }
  });

  it("marks text as a hover reveal target only when configured", () => {
    const { rerender } = render(<Text>Queued</Text>);

    expect(
      screen.getByText("Queued").hasAttribute("data-dn-reveal-target"),
    ).toBe(false);

    rerender(<Text hoverVisibility="hover">Queued</Text>);

    expect(
      screen.getByText("Queued").getAttribute("data-dn-reveal-target"),
    ).toBe("hover");
  });

  it("changes white-space only when wrapping is explicitly configured", () => {
    const styles = document.createElement("style");
    styles.textContent = readFileSync(
      "src/react/components/Text/Text.css",
      "utf8",
    );
    document.head.append(styles);

    try {
      render(
        <>
          <Text>Inherit wrapping</Text>
          <Text wrap={false}>Stay on one line</Text>
          <Text wrap>Allow wrapping</Text>
        </>,
      );

      expect(
        screen.getByText("Inherit wrapping").hasAttribute("data-dn-text-wrap"),
      ).toBe(false);
      expect(
        getComputedStyle(screen.getByText("Stay on one line")).whiteSpace,
      ).toBe("nowrap");
      expect(
        getComputedStyle(screen.getByText("Allow wrapping")).whiteSpace,
      ).toBe("normal");
    } finally {
      styles.remove();
    }
  });

  it("preserves primitive string children for custom and text-only elements", () => {
    function ChildType({ children }: { children?: ReactNode }) {
      return <span>{typeof children}</span>;
    }

    const { container } = render(<Text as={ChildType}>Plain text</Text>);
    expect(container.textContent).toBe("string");
    expect(renderToStaticMarkup(<Text as="title">Plain text</Text>)).toContain(
      ">Plain text</title>",
    );
  });

  it("preserves the static value when rendered as a textarea", () => {
    // React recommends value or defaultValue, but existing polymorphic children remain supported.
    const warning = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      render(
        <Text as="textarea" aria-label="Notes">
          Plain text
        </Text>,
      );
      expect(
        (screen.getByRole("textbox", { name: "Notes" }) as HTMLTextAreaElement)
          .value,
      ).toBe("Plain text");
    } finally {
      warning.mockRestore();
    }
  });

  it("reveals string children in comma-separated parts without losing whitespace", () => {
    const { container } = render(
      <Text animate>{"First,  second,\tthird"}</Text>,
    );
    const text = container.firstElementChild;

    expect(text?.textContent).toBe("First,  second,\tthird");
    expect(
      Array.from(text?.children ?? []).map((part) => part.textContent),
    ).toEqual(["First,", "  second,", "\tthird"]);
  });

  it("keeps text updates static until animationKey changes", () => {
    const { container, rerender } = render(
      <Text animate animationKey={0}>
        First, second
      </Text>,
    );
    const text = container.firstElementChild;
    const initialPart = text?.firstElementChild;

    rerender(
      <Text animate animationKey={0}>
        Updated, text
      </Text>,
    );
    expect(text?.textContent).toBe("Updated, text");
    expect(text?.children).toHaveLength(0);

    rerender(
      <Text animate animationKey={1}>
        Updated, text
      </Text>,
    );
    expect(text?.children).toHaveLength(2);
    expect(text?.firstElementChild).not.toBe(initialPart);
  });

  it("renders static text by default and when animation is disabled", () => {
    const { container, rerender } = render(<Text>First, second</Text>);
    expect(container.firstElementChild?.children).toHaveLength(0);

    rerender(
      <Text animate animationKey={0}>
        First, second
      </Text>,
    );
    rerender(
      <Text animate={false} animationKey={0}>
        First, second
      </Text>,
    );
    expect(container.firstElementChild?.children).toHaveLength(0);
    expect(container.textContent).toBe("First, second");
  });

  it("preserves rich children and consumes animation props", () => {
    const { container } = render(
      <Text animate animationKey="replay" as="p" className="custom-text">
        <strong>First, second</strong>
      </Text>,
    );
    const text = container.firstElementChild;

    expect(text?.tagName).toBe("P");
    expect(text?.classList.contains("custom-text")).toBe(true);
    expect(text?.children).toHaveLength(1);
    expect(text?.firstElementChild?.tagName).toBe("STRONG");
    expect(text?.hasAttribute("animate")).toBe(false);
    expect(text?.hasAttribute("animationKey")).toBe(false);
  });
});

it("highlights ordinary text and titles inside scroll surfaces only in debug mode", () => {
  const styles = document.createElement("style");
  styles.textContent = [
    "src/core/styles/internal.css",
    "src/core/styles/emphasis.css",
    "src/core/styles/debug.css",
    "src/react/components/ScrollArea/ScrollArea.css",
    "src/react/components/Text/Text.css",
  ]
    .map(readStylesForJsdom)
    .join("\n");
  document.head.append(styles);
  try {
    render(
      <div data-dn-color="destructive">
        <ScrollArea>
          <Text title>History</Text>
          <Text>Profile updated</Text>
          <Text emphasis="secondary">Supporting detail</Text>
          <span data-dn-text-title="">Native title</span>
        </ScrollArea>
      </div>,
    );
    const texts = [
      screen.getByText("History"),
      screen.getByText("Profile updated"),
      screen.getByText("Supporting detail"),
      screen.getByText("Native title"),
    ];
    const normalColors = texts.map((text) => getComputedStyle(text).color);
    const debugColor = "var(--dn-color-debug)";
    expect(normalColors.every((color) => color !== debugColor)).toBe(true);
    setDensityDebugMode(true);
    expect(texts.map((text) => getComputedStyle(text).color)).toEqual(
      texts.map(() => debugColor),
    );
    setDensityDebugMode(false);
    expect(texts.map((text) => getComputedStyle(text).color)).toEqual(
      normalColors,
    );
  } finally {
    setDensityDebugMode(false);
    styles.remove();
  }
});
