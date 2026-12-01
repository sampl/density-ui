import "density-ui/core.css";
import "density-ui/themes.css";
import "density-ui/react.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ExampleBrowser from "./ExampleBrowser";
import "./dev.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The Density examples root element is missing.");
}

createRoot(rootElement).render(
  <StrictMode>
    <ExampleBrowser />
  </StrictMode>,
);
