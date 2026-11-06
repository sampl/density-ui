import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import TableScrollExample from "./TableScrollExample";

describe("Table scrolling documentation example", () => {
  it("lets both bounded table containers shrink with their parent", () => {
    const html = renderToStaticMarkup(<TableScrollExample />);
    const containers = html.match(
      /<div[^>]*style="[^"]*max-width:420px[^"]*"[^>]*>/g,
    );

    expect(containers).toHaveLength(2);
    for (const container of containers ?? []) {
      expect(container).toContain("width:100%");
    }
    expect(html.match(/dn-base-ui-scroll-area-horizontal/g)).toHaveLength(2);
  });
});
