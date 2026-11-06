import "density-ui/core.css";
import "density-ui/themes.css";
import "density-ui/react.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemePreview } from "./ThemePreview";
import "./theme-preview.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("The Density theme preview root is missing.");

createRoot(rootElement).render(
  <StrictMode>
    <ThemePreview />
  </StrictMode>,
);
