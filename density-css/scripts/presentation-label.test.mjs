import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const labelPresentationStyles = readFileSync(
  new URL("../src/presentation-label.css", import.meta.url),
  "utf8",
);

describe("label presentation", () => {
  it("keeps explicitly secondary button labels at secondary contrast", () => {
    const buttonLabelRule =
      '[data-dn-presentation="button"] [data-dn-presentation="label"]';
    const secondaryButtonLabelRule =
      '[data-dn-presentation="button"]\n    [data-dn-presentation="label"][data-dn-emphasis="secondary"]';

    assert.ok(
      labelPresentationStyles.indexOf(secondaryButtonLabelRule) >
        labelPresentationStyles.indexOf(buttonLabelRule),
    );
    assert.match(
      labelPresentationStyles,
      /\[data-dn-presentation="label"\]\[data-dn-emphasis="secondary"\][\s\S]*--dn-emphasis-label-color: var\(--dn-color-text-secondary\)/,
    );
  });

  it("maps ghost text variants to their semantic text colors", () => {
    assert.match(
      labelPresentationStyles,
      /\[data-dn-emphasis="ghost-secondary"\][\s\S]*--dn-emphasis-label-color: var\(--dn-color-text-secondary\)/,
    );
    assert.match(
      labelPresentationStyles,
      /\[data-dn-emphasis="ghost-tertiary"\][\s\S]*--dn-emphasis-label-color: var\(--dn-color-text-tertiary\)/,
    );
  });
});
