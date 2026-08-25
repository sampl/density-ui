import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, FormActions } from "../../index";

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
  });
});
