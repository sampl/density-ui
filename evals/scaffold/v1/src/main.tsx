import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "density-ui/core.css";
import "density-ui/themes.css";
import "density-ui/react.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
