// cspell:ignore Webflow Squarespace Supabase ProtoLang
import type { ComponentType } from "react";

import TransitOperationsExample from "./apps/TransitOperationsExample";

import AgriculturePlantingExample from "./apps/AgriculturePlantingExample";
import AiChatAppExample from "./apps/AiChatAppExample";
import CompanyWikiExample from "./apps/CompanyWikiExample";
import ContentDashboardExample from "./apps/ContentDashboardExample";
import DawExample from "./apps/DawExample";
import DatabaseAdminExample from "./apps/DatabaseAdminExample";
import ElectionNightExample from "./apps/ElectionNightExample";
import IdeExample from "./apps/IdeExample";
import EmployeeDirectoryExample from "./apps/EmployeeDirectoryExample";
import KanbanBoardExample from "./apps/KanbanBoardExample";
import HomeAutomationExample from "./apps/HomeAutomationExample";
import MetricsDashboardExample from "./apps/MetricsDashboardExample";
import MarsRoverExample from "./apps/MarsRoverExample";
import OnboardingWizardExample from "./apps/OnboardingWizardExample";
import ProtoLangExample from "./apps/ProtoLangExample";
import SaasLoginExample from "./apps/SaasLoginExample";
import StockTradingExample from "./apps/StockTradingExample";
import SettingsPageExample from "./apps/SettingsPageExample";
import VideoEditorExample from "./apps/VideoEditorExample";

import MapExplorerExample from "./apps/MapExplorerExample";
import DesignEditorExample from "./apps/DesignEditorExample";
import WebBrowserExample from "./apps/WebBrowserExample";

export type ExampleId =
  | "employee-directory"
  | "transit-operations"
  | "agriculture-planting"
  | "mars-rover"
  | "map-explorer"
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
  | "election-night"
  | "protolang";

export type Example = {
  id: ExampleId;
  title: string;
  summary: string;
  explanation: string;
  comparators?: readonly string[];
  secret?: true;
  component: ComponentType;
};

export const allExamples: readonly Example[] = [
  {
    id: "code-editor-ide",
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
    title: "Company wiki",
    summary:
      "An internal handbook with nested page navigation and an onboarding guide.",
    explanation:
      "This example pairs a compact wiki tree and page toolbar with a focused reading area for long-form documentation.",
    comparators: ["Notion", "Confluence"],
    component: CompanyWikiExample,
  },
  {
    id: "video-editor",
    secret: true,
    title: "Video editor",
    summary:
      "A media editing layout with preview, timeline, inspector, and asset controls.",
    explanation:
      "This example focuses on creative tooling where the primary canvas, editing timeline, and side panels all need to remain available at once.",
    component: VideoEditorExample,
  },
  {
    id: "stock-trading-tool",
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
    secret: true,
    title: "Onboarding wizard",
    summary: "A workspace setup wizard with progress and large checkboxes.",
    explanation:
      "This example shows a SaaS onboarding screen with a two-column panel, clear step states, and a focused workspace goals form.",
    component: OnboardingWizardExample,
  },
  {
    id: "saas-login",
    secret: true,
    title: "SaaS login",
    summary: "A split login screen with a workspace analytics preview.",
    explanation:
      "A static Northstar sign-in screen pairs credential, social, and single sign-on options with a layered workspace activity chart and fixed pagination.",
    component: SaasLoginExample,
  },
  {
    id: "kanban-board",
    secret: true,
    title: "Kanban board",
    summary:
      "A dense engineering board with project navigation, issue cards, and workflow totals.",
    explanation:
      "This example uses layered Density views for four workflow columns and their cards, with project context, priorities, assignees, and story points visible at a glance.",
    component: KanbanBoardExample,
  },
  {
    id: "map-explorer",
    secret: true,
    title: "Map explorer",
    summary:
      "A map workspace with saved places and floating navigation controls.",
    explanation:
      "A static Google Maps-inspired interface with an illustrative street map, docked saved places, and floating search, layers, compass, location, and scale controls.",
    component: MapExplorerExample,
  },
  {
    id: "agriculture-planting",
    secret: true,
    title: "Planting console",
    summary:
      "A wide in-cab precision planting display with field guidance and row health.",
    explanation:
      "A static tractor operator console pairs an authored field map with planting readings, generous touch controls, and a blocked-row alert. All sample content is fixed and works offline.",
    component: AgriculturePlantingExample,
  },
  {
    id: "mars-rover",
    secret: true,
    title: "Mars rover",
    summary:
      "A scientific driving console with rover cameras, route planning, telemetry, and robotic arm controls.",
    explanation:
      "A static rover scene pairs offline Mars imagery with planned collection stops, mapping overlays, simultaneous drive and robotic arm controls, and fixed power and communication readings.",
    component: MarsRoverExample,
  },
  {
    id: "transit-operations",
    secret: true,
    title: "Transit operations",
    summary:
      "A dense subway dispatch workspace with actual NYC route geometry and fixed sample trains.",
    explanation:
      "A private static operations showcase pairs bundled Lower Manhattan and Brooklyn subway geometry with nine illustrative trains, service alerts, selected-train details, and a delay table. No live data or operational connection.",
    component: TransitOperationsExample,
  },
  {
    id: "design-editor",
    title: "Design editor",
    summary: "A design canvas between a layer tree and property inspector.",
    explanation:
      "A static Figma-inspired workspace with docked layers and properties, a selected design frame, and floating drawing and zoom controls.",
    comparators: ["Figma", "Framer", "Photoshop", "Illustrator", "Affinity"],
    component: DesignEditorExample,
  },
  {
    id: "web-browser",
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
    ],
    component: WebBrowserExample,
  },
  {
    id: "election-night",
    secret: true,
    title: "Election night",
    summary:
      "A fictional presidential election dashboard with state results and a path to 270 electoral votes.",
    explanation:
      "An election-night snapshot keeps forecast odds, reported vote leads, and called electoral votes distinct, with a state map, polls, and recent election news.",
    component: ElectionNightExample,
  },
  {
    id: "protolang",
    secret: true,
    title: "Language learning",
    summary:
      "A compact workspace for learning Italian, with progress tracking and quick practice.",
    explanation:
      "An IDE-like language dashboard pairs a study streak and skill and vocabulary progress with review for selected words, conversation practice, reference, and media.",
    component: ProtoLangExample,
  },
];

export const publicExamples = allExamples.filter((example) => !example.secret);

export function getExampleById(id: string): Example | undefined {
  return allExamples.find((example) => example.id === id);
}

export function getPublicExampleById(id: string): Example | undefined {
  return publicExamples.find((example) => example.id === id);
}
