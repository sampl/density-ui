import {
  Avatar,
  Button,
  Heading,
  Input,
  Label,
  ListItem,
  MacTrafficLights,
  Separator,
  Tabs,
  View,
  Window,
} from "density-ui/react";
import {
  ArrowLeft,
  ArrowRight,
  EllipsisVertical,
  Gauge,
  Globe,
  History,
  House,
  Pin,
  Plus,
  Puzzle,
  RotateCw,
  Search,
  Star,
} from "lucide-react";
import "./web-browser.css";

const profilePhoto = new URL("./assets/sampl.webp", import.meta.url).href;

const siteArtwork = {
  notes: <path d="M5 5h10v2H7v2h6v2H7v4H5z" />,
  calendar: (
    <path
      d="M5 6h10v9H5zm1.5 3v4.5h7V9zM7 4h1v2H7zm5 0h1v2h-1z"
      fillRule="evenodd"
    />
  ),
  design: <path d="m10 4 6 6-6 6-6-6zm0 3-3 3 3 3 3-3z" fillRule="evenodd" />,
};

function SiteIcon({ site }: { site: keyof typeof siteArtwork }) {
  return (
    <svg
      aria-hidden="true"
      className={`web-browser-site-icon web-browser-site-${site}`}
      viewBox="0 0 20 20"
    >
      <rect width="20" height="20" rx="5" />
      <g fill="currentColor">{siteArtwork[site]}</g>
    </svg>
  );
}

const tabs = [
  {
    id: "new",
    label: "New tab",
    childrenStart: <Globe aria-hidden="true" size={16} />,
    dismissable: true,
  },
  {
    id: "notes",
    label: "Studio notes",
    childrenStart: <SiteIcon site="notes" />,
  },
  {
    id: "calendar",
    label: "Calendar",
    childrenStart: <SiteIcon site="calendar" />,
  },
];

const favorites = [
  {
    title: "GitHub",
    icon: (
      <img
        alt=""
        src={new URL("./assets/browser/github.ico", import.meta.url).href}
      />
    ),
  },
  {
    title: "Gmail",
    icon: (
      <img
        alt=""
        src={new URL("./assets/browser/gmail.ico", import.meta.url).href}
      />
    ),
  },
  {
    title: "AP News",
    icon: (
      <img
        alt=""
        src={new URL("./assets/browser/ap-news.png", import.meta.url).href}
      />
    ),
  },
  {
    title: "NYC 311",
    icon: (
      <img
        alt=""
        src={new URL("./assets/browser/nyc-311.ico", import.meta.url).href}
      />
    ),
  },
  {
    title: "Add shortcut",
    icon: <Plus aria-hidden="true" size={20} strokeWidth={1.75} />,
  },
];

const recentPages = [
  {
    title: "Field notes for spring",
    visited: "12 min ago",
    icon: <SiteIcon site="notes" />,
  },
  {
    title: "Interface patterns",
    visited: "1 hour ago",
    icon: <SiteIcon site="design" />,
  },
  {
    title: "Weekly planning",
    visited: "Yesterday",
    icon: <SiteIcon site="calendar" />,
  },
];

export default function WebBrowserExample() {
  return (
    <Window
      aria-label="Web browser example"
      role="region"
      padding={false}
      className="web-browser"
    >
      <View
        className="web-browser-tab-strip"
        orientation="horizontal"
        align="center"
        gap="xs"
        depth="2"
        padding={false}
      >
        <MacTrafficLights className="web-browser-lights" />
        <Tabs
          className="web-browser-tabs"
          listProps={{ "aria-label": "Browser tabs" }}
          value="new"
          items={tabs}
          tabStyle="button"
          gap="xs"
          size="md"
          padding={false}
        />
        <Button
          aria-label="New tab"
          emphasis="ghost-secondary"
          size="md"
          square
        >
          <Plus aria-hidden="true" size={16} />
        </Button>
        <Button
          aria-label="Browser profile"
          className="web-browser-profile"
          emphasis="ghost-secondary"
          padding={false}
          radius="full"
          size="md"
          square
        >
          <Avatar
            alt="Sam Pierce Lolla"
            fallback="SPL"
            size="sm"
            src={profilePhoto}
          />
        </Button>
      </View>

      <View
        className="web-browser-navigation"
        aria-label="Browser navigation"
        role="toolbar"
        layout="grid"
        orientation="horizontal"
        align="center"
        gap="xs"
        depth="1"
        size="md"
        padding={false}
      >
        <View
          className="web-browser-navigation-start"
          orientation="horizontal"
          align="center"
          gap="xs"
          padding={false}
        >
          <Button aria-label="Back" emphasis="ghost-secondary" square disabled>
            <ArrowLeft aria-hidden="true" size={16} />
          </Button>
          <Button
            aria-label="Forward"
            emphasis="ghost-secondary"
            square
            disabled
          >
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
          <Button aria-label="Reload" emphasis="ghost-secondary" square>
            <RotateCw aria-hidden="true" size={16} />
          </Button>
          <Button aria-label="Home" emphasis="ghost-secondary" square>
            <House aria-hidden="true" size={16} />
          </Button>
        </View>

        <View
          className="web-browser-address"
          orientation="horizontal"
          align="center"
          padding={false}
        >
          <Globe aria-hidden="true" size={15} />
          <Input
            aria-label="Address bar"
            emphasis="secondary"
            size="md"
            value=""
            placeholder="Search or enter an address"
            readOnly
          />
          <Button
            aria-label="Bookmark this page"
            emphasis="ghost-secondary"
            radius="full"
            square
          >
            <Star aria-hidden="true" size={15} />
          </Button>
        </View>

        <View
          className="web-browser-navigation-end"
          orientation="horizontal"
          align="center"
          gap="xs"
          padding={false}
        >
          <Button aria-label="Pin" emphasis="ghost-secondary" square>
            <Pin aria-hidden="true" size={16} />
          </Button>
          <Button aria-label="Plugins" emphasis="ghost-secondary" square>
            <Puzzle aria-hidden="true" size={16} />
          </Button>
          <Button aria-label="Meter" emphasis="ghost-secondary" square>
            <Gauge aria-hidden="true" size={16} />
          </Button>
          <Button aria-label="Browser menu" emphasis="ghost-secondary" square>
            <EllipsisVertical aria-hidden="true" size={16} />
          </Button>
        </View>
      </View>
      <Separator />

      <View
        className="web-browser-page"
        aria-label="New tab page"
        role="main"
        align="center"
        depth="1"
        padding={false}
      >
        <View className="web-browser-content" padding={false}>
          <View className="web-browser-search-section" gap="lg" padding={false}>
            <Heading
              size="3xl"
              title={<h1>What are you looking for today?</h1>}
            />
            <View
              className="web-browser-search"
              orientation="horizontal"
              align="center"
              padding={false}
            >
              <Search aria-hidden="true" size={19} />
              <Input
                aria-label="Search the web"
                type="search"
                size="2xl"
                placeholder="Search the web"
                emphasis="secondary"
                value=""
                readOnly
              />
            </View>
          </View>

          <View aria-label="Favorites" role="group" padding={false} gap="sm">
            <Label as="h2" title>
              Favorites
            </Label>
            <View className="web-browser-favorites" padding={false} gap="sm">
              {favorites.map(({ title, icon }) => (
                <Button
                  key={title}
                  className="web-browser-shortcut"
                  emphasis="ghost-secondary"
                >
                  <span className="web-browser-shortcut-icon">{icon}</span>
                  <Label size="sm">{title}</Label>
                </Button>
              ))}
            </View>
          </View>

          <View aria-label="Recent pages" role="group" padding={false} gap="sm">
            <View
              orientation="horizontal"
              align="center"
              justify="between"
              padding={false}
            >
              <Label as="h2" title>
                Recent pages
              </Label>
              <Button emphasis="ghost-tertiary" size="sm">
                <History aria-hidden="true" size={14} />
                History
              </Button>
            </View>
            <View
              className="web-browser-recent-pages"
              role="list"
              padding={false}
              gap="xs"
              depth="2"
            >
              {recentPages.map(({ title, visited, icon }) => (
                <ListItem
                  key={title}
                  as="li"
                  title={title}
                  childrenStart={icon}
                  childrenEnd={
                    <Label size="sm" emphasis="ghost-tertiary">
                      {visited}
                    </Label>
                  }
                />
              ))}
            </View>
          </View>
        </View>
      </View>
    </Window>
  );
}
