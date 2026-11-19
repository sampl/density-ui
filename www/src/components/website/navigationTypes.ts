export type WebsiteNavItem = {
  title: string;
  href: string;
  section?: string;
  isCurrent?: boolean;
  isComingSoon?: boolean;
  badge?: string;
};

export type PrimaryNavCurrent = "page" | "location";

export type PrimaryNavItem = Pick<WebsiteNavItem, "title" | "href"> & {
  current?: PrimaryNavCurrent;
};
