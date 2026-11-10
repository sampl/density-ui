import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

test("the shared example detail toolbar offers a Copy code link to Contact", () => {
  const page = readFileSync(new URL("./[id].astro", import.meta.url), "utf8");
  const wrapper = readFileSync(
    new URL(
      "../../components/InteractiveExampleWrapper.astro",
      import.meta.url,
    ),
    "utf8",
  );

  expect(page).toMatch(
    /<InteractiveExampleWrapper\b[^>]*\bcopyCodeHref="\/contact\/"/,
  );
  expect(wrapper).toMatch(
    /class="component-example-toolbar"[\s\S]*\{copyCodeHref && \(\s*<a\b[^>]*class="www-button\b[^"]*"[^>]*href=\{copyCodeHref\}[^>]*>\s*<Copy\b[^>]*aria-hidden="true"[^>]*\/>\s*<span>Copy code<\/span>/,
  );
});
