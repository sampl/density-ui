import type { ComponentType } from "react";
import AgriculturePlantingExample from "./apps/AgriculturePlantingExample";
import AiChatAppExample from "./apps/AiChatAppExample";
import CompanyWikiExample from "./apps/CompanyWikiExample";
import ContentDashboardExample from "./apps/ContentDashboardExample";
import DatabaseAdminExample from "./apps/DatabaseAdminExample";
import DesignEditorExample from "./apps/DesignEditorExample";
import DocumentEditorExample from "./apps/DocumentEditorExample";
import ElectionNightExample from "./apps/ElectionNightExample";
import EmployeeDirectoryExample from "./apps/EmployeeDirectoryExample";
import FileBrowserExample from "./apps/FileBrowserExample";
import HomeAutomationExample from "./apps/HomeAutomationExample";
import IdeExample from "./apps/IdeExample";
import KanbanBoardExample from "./apps/KanbanBoardExample";
import MarsRoverExample from "./apps/MarsRoverExample";
import MetricsDashboardExample from "./apps/MetricsDashboardExample";
import StockTradingExample from "./apps/StockTradingExample";
import TransitOperationsExample from "./apps/TransitOperationsExample";
import WebBrowserExample from "./apps/WebBrowserExample";
import type { ExampleId } from "./examples";

// Import directly from public apps to keep private apps outside client preview bundles.
export const publicExampleComponents: Partial<
  Record<ExampleId, ComponentType>
> = {
  "agriculture-planting": AgriculturePlantingExample,
  "ai-chat-app": AiChatAppExample,
  "code-editor-ide": IdeExample,
  "company-wiki": CompanyWikiExample,
  "content-dashboard-cms": ContentDashboardExample,
  "database-administration": DatabaseAdminExample,
  "design-editor": DesignEditorExample,
  "document-editor": DocumentEditorExample,
  "election-night": ElectionNightExample,
  "employee-directory": EmployeeDirectoryExample,
  "file-browser": FileBrowserExample,
  "home-automation": HomeAutomationExample,
  "kanban-board": KanbanBoardExample,
  "mars-rover": MarsRoverExample,
  "metrics-dashboard": MetricsDashboardExample,
  "stock-trading-tool": StockTradingExample,
  "transit-operations": TransitOperationsExample,
  "web-browser": WebBrowserExample,
};
