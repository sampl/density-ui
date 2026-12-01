import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { Button, FormActions } from "../../index";

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent =
    readFileSync("src/core/styles/layout.css", "utf8") +
    readFileSync("src/react/components/FormActions/FormActions.css", "utf8");
  document.head.append(style);
});

describe("FormActions", () => {
  it("lays out arbitrary action controls and preserves caller classes", () => {
    render(
      <FormActions aria-label="Form actions" className="custom-actions">
        <Button type="button">Cancel</Button>
        <Button type="button" emphasis="primary">
          Save
        </Button>
      </FormActions>,
    );

    const formActions = screen.getByLabelText("Form actions");
    expect(formActions.classList).toContain("dn-base-ui-form-actions");
    expect(formActions.classList).toContain("custom-actions");
    expect(formActions.textContent).toBe("CancelSave");
    const styles = getComputedStyle(formActions);
    expect(styles.display).toBe("flex");
    expect(styles.flexWrap).toBe("wrap");
    expect(styles.justifyContent).toBe("flex-end");
    expect(styles.gap).toBe("var(--dn-size-current-gap)");
    expect(styles.padding).toBe("0px");
  });
});
