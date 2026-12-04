import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import TableVerticalAlignExample from "./TableVerticalAlignExample";
import DataTableVerticalAlignExample from "../data-table/DataTableVerticalAlignExample";

describe("Table vertical alignment documentation", () => {
  it.each([
    ["Table", TableVerticalAlignExample],
    ["DataTable", DataTableVerticalAlignExample],
  ] as const)(
    "shows every alignment with mixed-height %s cells",
    (_, Example) => {
      const html = renderToStaticMarkup(<Example />);

      expect(
        html.match(/data-dn-table-vertical-align="(top|middle|bottom)"/g),
      ).toEqual([
        'data-dn-table-vertical-align="top"',
        'data-dn-table-vertical-align="middle"',
        'data-dn-table-vertical-align="bottom"',
      ]);
      expect(html.match(/Public API/g)).toHaveLength(3);
      expect(html.match(/Maya Chen/g)).toHaveLength(3);
    },
  );
});
