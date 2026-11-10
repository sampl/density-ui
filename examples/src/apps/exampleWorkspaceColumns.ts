type SidebarTrack = {
  minRem: number;
  defaultRem: number;
  width?: number;
};

export function exampleWorkspaceColumns(
  left: SidebarTrack,
  centerMinRem: number,
  right: SidebarTrack,
  navigationRem = 0,
) {
  // Narrow frames scroll at the default workspace width. Within that space
  // the left sidebar has priority while both sidebars keep their minimums.
  const budget = `max(${left.defaultRem + right.defaultRem}rem, calc(100% - ${centerMinRem + navigationRem}rem - 2px))`;
  const leftTrack =
    left.width === undefined
      ? `${left.defaultRem}rem`
      : `clamp(${left.minRem}rem, ${left.width}px, calc(${budget} - ${right.width === undefined ? right.defaultRem : right.minRem}rem))`;
  const rightTrack =
    right.width === undefined
      ? `${right.defaultRem}rem`
      : `clamp(${right.minRem}rem, ${right.width}px, calc(${budget} - ${leftTrack}))`;

  const navigation = navigationRem ? `${navigationRem}rem ` : "";
  return `${navigation}${leftTrack} 1px minmax(${centerMinRem}rem, 1fr) 1px ${rightTrack}`;
}
