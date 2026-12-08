import type { ComponentType } from "react";
import AgriculturePlantingExample from "./apps/agriculture-planting/AgriculturePlantingExample";
import AiChatAppExample from "./apps/ai-chat-app/AiChatAppExample";
import CompanyWikiExample from "./apps/company-wiki/CompanyWikiExample";
import DatabaseAdminExample from "./apps/database-administration/DatabaseAdminExample";
import DesignEditorExample from "./apps/design-editor/DesignEditorExample";
import DocumentEditorExample from "./apps/document-editor/DocumentEditorExample";
import ElectionNightExample from "./apps/election-night/ElectionNightExample";
import EmployeeDirectoryExample from "./apps/employee-directory/EmployeeDirectoryExample";
import FileBrowserExample from "./apps/file-browser/FileBrowserExample";
import IdeExample from "./apps/code-editor-ide/IdeExample";
import KanbanBoardExample from "./apps/kanban-board/KanbanBoardExample";
import MarsRoverExample from "./apps/mars-rover/MarsRoverExample";
import MetricsDashboardExample from "./apps/metrics-dashboard/MetricsDashboardExample";
import StockTradingExample from "./apps/stock-trading-tool/StockTradingExample";
import TransitOperationsExample from "./apps/transit-operations/TransitOperationsExample";
import VideoEditorExample from "./apps/video-editor/VideoEditorExample";
import WebBrowserExample from "./apps/web-browser/WebBrowserExample";
import type { ExampleId } from "./examples";

// Import directly from public apps to keep private apps outside client preview bundles.
export const publicExampleComponents: Partial<
  Record<ExampleId, ComponentType>
> = {
  "agriculture-planting": AgriculturePlantingExample,
  "ai-chat-app": AiChatAppExample,
  "code-editor-ide": IdeExample,
  "company-wiki": CompanyWikiExample,
  "database-administration": DatabaseAdminExample,
  "design-editor": DesignEditorExample,
  "document-editor": DocumentEditorExample,
  "election-night": ElectionNightExample,
  "employee-directory": EmployeeDirectoryExample,
  "file-browser": FileBrowserExample,
  "kanban-board": KanbanBoardExample,
  "mars-rover": MarsRoverExample,
  "metrics-dashboard": MetricsDashboardExample,
  "stock-trading-tool": StockTradingExample,
  "transit-operations": TransitOperationsExample,
  "video-editor": VideoEditorExample,
  "web-browser": WebBrowserExample,
};
