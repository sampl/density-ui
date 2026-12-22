// cspell:ignore Webflow Squarespace Supabase ProtoLang
import type { DensityTheme } from "density-ui/theme";
import type { ComponentType } from "react";

import TransitOperationsExample from "./apps/transit-operations/TransitOperationsExample";

import AgriculturePlantingExample from "./apps/agriculture-planting/AgriculturePlantingExample";
import AiChatAppExample from "./apps/ai-chat-app/AiChatAppExample";
import CompanyWikiExample from "./apps/company-wiki/CompanyWikiExample";
import ContentDashboardExample from "./apps/content-dashboard-cms/ContentDashboardExample";
import DawExample from "./apps/digital-audio-workstation/DawExample";
import DatabaseAdminExample from "./apps/database-administration/DatabaseAdminExample";
import ElectionNightExample from "./apps/election-night/ElectionNightExample";
import IdeExample from "./apps/code-editor-ide/IdeExample";
import EmployeeDirectoryExample from "./apps/employee-directory/EmployeeDirectoryExample";
import KanbanBoardExample from "./apps/kanban-board/KanbanBoardExample";
import HomeAutomationExample from "./apps/home-automation/HomeAutomationExample";
import MetricsDashboardExample from "./apps/metrics-dashboard/MetricsDashboardExample";
import MarsRoverExample from "./apps/mars-rover/MarsRoverExample";
import OnboardingWizardExample from "./apps/onboarding-wizard/OnboardingWizardExample";
import ProtoLangExample from "./apps/protolang/ProtoLangExample";
import SaasLoginExample from "./apps/saas-login/SaasLoginExample";
import StockTradingExample from "./apps/stock-trading-tool/StockTradingExample";
import SettingsPageExample from "./apps/settings-page/SettingsPageExample";
import VideoEditorExample from "./apps/video-editor/VideoEditorExample";

import MapExplorerExample from "./apps/map-explorer/MapExplorerExample";
import PrecipitationDashboardExample from "./apps/precipitation-dashboard/PrecipitationDashboardExample";
import DesignEditorExample from "./apps/design-editor/DesignEditorExample";
import WebBrowserExample from "./apps/web-browser/WebBrowserExample";
import { BrowserDevtoolsExample } from "./apps/browser-devtools/BrowserDevtoolsExample";
import DocumentEditorExample from "./apps/document-editor/DocumentEditorExample";
import FileBrowserExample from "./apps/file-browser/FileBrowserExample";

export type ExampleId =
  | "employee-directory"
  | "transit-operations"
  | "agriculture-planting"
  | "mars-rover"
  | "map-explorer"
  | "precipitation-dashboard"
  | "design-editor"
  | "code-editor-ide"
  | "digital-audio-workstation"
  | "company-wiki"
  | "video-editor"
  | "stock-trading-tool"
  | "ai-chat-app"
  | "metrics-dashboard"
  | "home-automation"
  | "content-dashboard-cms"
  | "database-administration"
  | "settings-page"
  | "onboarding-wizard"
  | "saas-login"
  | "kanban-board"
  | "web-browser"
  | "browser-devtools"
  | "election-night"
  | "protolang"
  | "document-editor"
  | "file-browser";

export type Example = {
  id: ExampleId;
  title: string;
  summary: string;
  explanation: string;
  defaultTheme: DensityTheme["id"];
  comparators?: readonly string[];
  secret?: true;
  component: ComponentType;
};

export const allExamples: readonly Example[] = [
  {
    id: "code-editor-ide",
    defaultTheme: "density-modern-dark",
    title: "Code editor (IDE)",
    summary:
      "A compact workspace for editing code, reviewing files, and scanning tool panels.",
    explanation:
      "This example shows how Density handles a technical workspace with persistent navigation, stacked panels, compact controls, and an editor surface that stays readable without wasting space.",
    comparators: [
      "Visual Studio Code",
      "Cursor",
      "JetBrains",
      "Sublime Text",
      "Zed",
    ],
    component: IdeExample,
  },
  {
    id: "employee-directory",
    defaultTheme: "density-modern-dark",
    secret: true,
    title: "Employee directory",
    summary:
      "A people workspace for employee access, invitations, and profiles.",
    explanation:
      "This interactive example combines a sortable, selectable employee table with a profile inspector and local invitation actions.",
    comparators: ["Rippling", "BambooHR", "Okta"],
    component: EmployeeDirectoryExample,
  },
  {
    id: "digital-audio-workstation",
    defaultTheme: "density-sculpted-dark",
    secret: true,
    title: "Audio workstation (DAW)",
    summary:
      "A music production interface with tracks, meters, controls, and timeline density.",
    explanation:
      "This example uses an audio workstation to stress-test horizontal timelines, repeated track controls, nested toolbars, and signal-heavy status surfaces.",
    component: DawExample,
  },
  {
    id: "company-wiki",
    defaultTheme: "density-modern-dark",
    title: "Company wiki",
    summary:
      "An internal handbook with nested page navigation and an onboarding guide.",
    explanation:
      "This example pairs a compact wiki tree and page toolbar with a focused reading area for long-form documentation.",
    comparators: ["Notion", "Confluence", "Obsidian"],
    component: CompanyWikiExample,
  },
  {
    id: "video-editor",
    defaultTheme: "density-onyx-dark",
    title: "Video editor",
    summary:
      "An Iceland road-trip film with a media bin, program monitor, and editing timeline.",
    explanation:
      "The monitor shows the shot at the playhead. Filmstrips, titles, and audio waveforms show how the sequence fits together.",
    component: VideoEditorExample,
  },
  {
    id: "stock-trading-tool",
    defaultTheme: "density-modern-dark",
    title: "Trading terminal",
    summary:
      "A financial workspace for market data, charts, orders, and portfolio context.",
    explanation:
      "This example explores dense financial UI with tabular data, chart context, rapid scanning, and high-contrast state changes.",
    comparators: ["TradingView", "Bloomberg Terminal"],
    component: StockTradingExample,
  },
  {
    id: "ai-chat-app",
    defaultTheme: "density-modern-dark",
    title: "AI chat",
    summary:
      "A chat product surface with conversation history, model controls, and output panes.",
    explanation:
      "This example shows how conversational products can support focused reading while keeping project context, controls, and generated artifacts close at hand.",
    comparators: ["ChatGPT", "Claude", "Grok", "T3 Code", "OpenCode"],
    component: AiChatAppExample,
  },
  {
    id: "metrics-dashboard",
    defaultTheme: "density-dracula-dark",
    title: "Metrics dashboard",
    summary:
      "An operations dashboard for service health, incidents, alerts, and live metrics.",
    explanation:
      "This example shows a Grafana-style monitoring surface with dense charts, alert context, time controls, and scan-friendly status panels.",
    comparators: ["Grafana", "Datadog"],
    component: MetricsDashboardExample,
  },
  {
    id: "home-automation",
    defaultTheme: "density-catppuccin-dark",
    secret: true,
    title: "Home automation",
    summary:
      "A smart home dashboard with climate readings, favorite lights, and a room presence map.",
    explanation:
      "This example pairs device cards and media controls with climate and energy trends, then layers household avatars over a floor plan using Density Canvas and CanvasOverlay.",
    comparators: ["Home Assistant", "openHAB"],
    component: HomeAutomationExample,
  },
  {
    id: "content-dashboard-cms",
    defaultTheme: "density-modern-dark",
    secret: true,
    title: "Content dashboard (CMS)",
    summary:
      "An editorial workspace for planning, reviewing, publishing, and tracking content.",
    explanation:
      "This example shows a content management dashboard with editorial queues, publishing controls, analytics, and review status all visible in one dense workspace.",
    comparators: ["Contentful", "Sanity", "Webflow", "Squarespace", "Wix"],
    component: ContentDashboardExample,
  },
  {
    id: "database-administration",
    defaultTheme: "density-modern-dark",
    title: "Database administration",
    summary:
      "A database workspace for building queries, scanning records, and inspecting row details.",
    explanation:
      "This example shows how Density supports database administration with persistent navigation, schema hierarchy, stacked query and table panels, and a compact record inspector.",
    comparators: ["Supabase", "pgAdmin", "DBeaver", "TablePlus", "DataGrip"],
    component: DatabaseAdminExample,
  },
  {
    id: "settings-page",
    defaultTheme: "density-modern-dark",
    secret: true,
    title: "Settings page",
    summary:
      "A SaaS settings page with category navigation and a focused general settings surface.",
    explanation:
      "This static example shows profile, workspace, and preference settings with Density form controls and a persistent category sidebar.",
    component: SettingsPageExample,
  },
  {
    id: "onboarding-wizard",
    defaultTheme: "density-catppuccin-dark",
    secret: true,
    title: "Onboarding wizard",
    summary: "A workspace setup wizard with progress and large checkboxes.",
    explanation:
      "This example shows a SaaS onboarding screen with a two-column panel, clear step states, and a focused workspace goals form.",
    component: OnboardingWizardExample,
  },
  {
    id: "saas-login",
    defaultTheme: "density-nord-dark",
    secret: true,
    title: "SaaS login",
    summary: "A split login screen with a workspace analytics preview.",
    explanation:
      "A static Northstar sign-in screen pairs credential, social, and single sign-on options with a layered workspace activity chart and fixed pagination.",
    component: SaasLoginExample,
  },
  {
    id: "kanban-board",
    defaultTheme: "density-modern-dark",
    title: "Kanban board",
    summary:
      "A dense engineering board with project navigation, issue cards, and workflow totals.",
    explanation:
      "This example uses layered Density views for four workflow columns and their cards, with project context, priorities, assignees, and story points visible at a glance.",
    comparators: ["Jira", "Trello", "Linear"],
    component: KanbanBoardExample,
  },
  {
    id: "map-explorer",
    defaultTheme: "density-solarized-dark",
    secret: true,
    title: "Map explorer",
    summary:
      "A map workspace with saved places and floating navigation controls.",
    explanation:
      "A static Google Maps-inspired interface with an illustrative street map, docked saved places, and floating search, layers, compass, location, and scale controls.",
    component: MapExplorerExample,
  },
  {
    id: "precipitation-dashboard",
    defaultTheme: "density-modern-dark",
    secret: true,
    title: "Precipitation dashboard",
    summary: "A political map with a weather forecast sidebar.",
    explanation:
      "A political map of Canada, Mexico, and the contiguous United States sits alongside a sample 48-hour precipitation total and five-day forecast for Atlanta.",
    component: PrecipitationDashboardExample,
  },
  {
    id: "agriculture-planting",
    defaultTheme: "density-gruvbox-dark",
    title: "Planting console",
    summary:
      "A wide in-cab precision planting display with field guidance and row health.",
    explanation:
      "A tractor operator console pairs a field map with an auto steer toggle, sample planting readings, and a blocked-row alert. The demo works offline.",
    comparators: ["John Deere Operations Center"],
    component: AgriculturePlantingExample,
  },
  {
    id: "mars-rover",
    defaultTheme: "density-modern-dark",
    title: "Mars rover",
    summary:
      "A scientific driving console with rover cameras, route planning, telemetry, and robotic arm controls.",
    explanation:
      "A static rover scene pairs offline Mars imagery with planned collection stops, mapping overlays, simultaneous drive and robotic arm controls, and fixed power and communication readings.",
    comparators: ["NASA", "Tesla ERP"],
    component: MarsRoverExample,
  },
  {
    id: "transit-operations",
    defaultTheme: "density-nord-dark",
    title: "Transit operations",
    summary:
      "A dense subway dispatch workspace with actual NYC route geometry and fixed sample trains.",
    explanation:
      "A static subway dispatch workspace pairs Lower Manhattan and Brooklyn route geometry with 15 fictional trains, service alerts, and a delay table.",
    component: TransitOperationsExample,
  },
  {
    id: "design-editor",
    defaultTheme: "density-modern-dark",
    title: "Design editor",
    summary: "A design canvas between a layer tree and property inspector.",
    explanation:
      "A static Figma-inspired workspace with docked layers and properties, a selected design frame, and floating drawing and zoom controls.",
    comparators: ["Figma", "Framer", "Photoshop", "Illustrator", "Affinity"],
    component: DesignEditorExample,
  },
  {
    id: "web-browser",
    defaultTheme: "density-nord-dark",
    title: "Web browser",
    summary:
      "A macOS browser window with tabs, navigation, and a search-led start page.",
    explanation:
      "A static new tab page with compact browser controls, a centered search field, favorite shortcuts, and recently visited pages.",
    comparators: [
      "Google Chrome",
      "Safari",
      "Firefox",
      "Opera",
      "Microsoft Edge",
      "Dia",
      "Arc",
    ],
    component: WebBrowserExample,
  },
  {
    id: "browser-devtools",
    defaultTheme: "density-modern-dark",
    title: "Browser DevTools",
    summary:
      "A standalone developer tools workspace with a DOM inspector, CSS rules, and a console drawer.",
    explanation:
      "The Elements panel pairs an expandable document tree with a selected element's styles and box model. The other tool tabs and console output are illustrative.",
    component: BrowserDevtoolsExample,
  },
  {
    id: "election-night",
    defaultTheme: "density-modern-dark",
    secret: true,
    title: "Election night",
    summary:
      "A fictional presidential election dashboard with state results and a path to 270 electoral votes.",
    explanation:
      "An election-night snapshot keeps forecast odds, reported vote leads, and called electoral votes distinct, with a state map, polls, and recent election news.",
    comparators: [
      "The New York Times",
      "CNN Magic Wall",
      "The Wall Street Journal",
    ],
    component: ElectionNightExample,
  },
  {
    id: "protolang",
    defaultTheme: "density-catppuccin-dark",
    secret: true,
    title: "Language learning",
    summary:
      "A compact workspace for learning Italian, with progress tracking and quick practice.",
    explanation:
      "An IDE-like language dashboard pairs a study streak and skill and vocabulary progress with review for selected words, conversation practice, reference, and media.",
    component: ProtoLangExample,
  },
  {
    id: "document-editor",
    defaultTheme: "density-modern-dark",
    title: "Document editor",
    summary:
      "A document workspace with a formatting toolbar, annotations, and a paged brief.",
    explanation:
      "A visual document editor pairs a compact formatting toolbar with a long-form project brief and document annotations. Formatting, editing, and collaboration controls remain illustrative.",
    comparators: ["Google Docs", "Microsoft Word", "Mac Pages"],
    component: DocumentEditorExample,
  },
  {
    id: "file-browser",
    defaultTheme: "density-modern-dark",
    title: "File browser",
    summary:
      "A workspace for browsing nested folders, finding files, and inspecting details.",
    explanation:
      "An interactive file table combines expandable folders, sibling sorting, recursive search, and a file details panel with familiar desktop and shared-drive navigation.",
    comparators: [
      "Mac Finder",
      "Google Drive",
      "Dropbox",
      "Windows File Explorer",
    ],
    component: FileBrowserExample,
  },
];

export const publicExamples = allExamples.filter((example) => !example.secret);

export function getExampleById(id: string): Example | undefined {
  return allExamples.find((example) => example.id === id);
}

export function getPublicExampleById(id: string): Example | undefined {
  return publicExamples.find((example) => example.id === id);
}
