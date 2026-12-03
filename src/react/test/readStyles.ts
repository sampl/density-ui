import { readFileSync } from "node:fs";
import postcss from "postcss";

export function readStylesForJsdom(file: string) {
  const styles = postcss.parse(readFileSync(file, "utf8"));
  // jsdom rejects nesting even inside feature queries its browser does not support.
  // The inspector is covered separately by CSS contract tests and browser checks.
  styles.walkAtRules("supports", (rule) => {
    if (rule.params.includes("anchor-scope")) rule.remove();
  });
  return styles.toString();
}
