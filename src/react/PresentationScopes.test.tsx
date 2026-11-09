import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge, Button, Field, Input, View } from "./index";

describe("presentation scopes", () => {
  it("omits size and emphasis attributes so ancestor scopes can apply", () => {
    render(
      <div data-dn-emphasis="secondary" data-dn-size="lg">
        <Button>Save</Button>
        <Badge>Draft</Badge>
      </div>,
    );

    for (const element of [
      screen.getByText("Save"),
      screen.getByText("Draft"),
    ]) {
      expect(element.hasAttribute("data-dn-size")).toBe(false);
      expect(element.hasAttribute("data-dn-emphasis")).toBe(false);
    }
  });

  it("keeps explicit component attributes as scope overrides", () => {
    render(
      <div data-dn-emphasis="secondary" data-dn-size="lg">
        <Button emphasis="primary" size="sm">
          Save
        </Button>
      </div>,
    );

    const button = screen.getByText("Save");
    expect(button.getAttribute("data-dn-size")).toBe("sm");
    expect(button.getAttribute("data-dn-emphasis")).toBe("primary");
  });

  it("lets Field labels and hints consume its stepped-down CSS context", () => {
    render(
      <div data-dn-size="lg">
        <Field label="Name" hint="Displayed publicly.">
          <Input value="" onChange={() => {}} />
        </Field>
      </div>,
    );

    expect(screen.getByText("Name").hasAttribute("data-dn-size")).toBe(false);
    expect(
      screen.getByText("Displayed publicly.").hasAttribute("data-dn-size"),
    ).toBe(false);
  });

  it("only establishes View scopes when explicitly configured", () => {
    const { container, rerender } = render(<View>Content</View>);
    const view = container.firstElementChild;
    expect(view?.hasAttribute("data-dn-size")).toBe(false);
    expect(view?.hasAttribute("data-dn-emphasis")).toBe(false);

    rerender(
      <View size="sm" emphasis="primary">
        Content
      </View>,
    );
    expect(view?.getAttribute("data-dn-size")).toBe("sm");
    expect(view?.getAttribute("data-dn-emphasis")).toBe("primary");
  });
});
