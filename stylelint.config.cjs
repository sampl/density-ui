const componentProperties = {
  "src/react/components/DataTable/DataTable.css": ["--dn-data-table-row-depth"],
  "src/react/charts/shared/Chart.css": [
    "--dn-base-ui-chart-height",
    "--dn-chart-color",
  ],
  "src/react/components/Fade/Fade.css": ["--dn-fade-size", "--dn-fade-color"],
  "src/react/components/Marquee/Marquee.css": [
    "--dn-marquee-duration",
    "--dn-marquee-distance",
  ],
  "src/react/components/ScrollArea/ScrollArea.css": ["--dn-fade-size"],
  "src/react/components/View/View.css": [
    "--dn-view-grid-columns",
    "--dn-view-grid-rows",
  ],
};

module.exports = {
  plugins: ["./src/core/tooling/stylelint-density-colors.mjs"],
  rules: { "density/no-rogue-tokens": true },
  overrides: [
    {
      files: ["src/react/**/*.css"],
      rules: { "density/no-rogue-tokens": [true, { severity: "warning" }] },
    },
    // These components set or consume local presentation values outside the theme registry.
    ...Object.entries(componentProperties).map(
      ([file, allowedCustomProperties]) => ({
        files: [file],
        rules: {
          "density/no-rogue-tokens": [
            true,
            { severity: "warning", allowedCustomProperties },
          ],
        },
      }),
    ),
  ],
};
