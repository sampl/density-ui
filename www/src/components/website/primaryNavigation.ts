import type { PrimaryNavCurrent } from "./navigationTypes";

export function getPrimaryNavCurrent(
  pathname: string,
  href: string,
): PrimaryNavCurrent | undefined {
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const linkPath = href.replace(/\/+$/, "") || "/";

  if (currentPath === linkPath) return "page";
  if (linkPath !== "/" && currentPath.startsWith(`${linkPath}/`)) {
    return "location";
  }
}
