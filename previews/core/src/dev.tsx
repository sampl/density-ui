import "density-ui/core.css";
import "density-ui/themes.css";
import "density-ui/react.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CorePreview } from "./CorePreview";
import "./core-preview.css";

const root = document.getElementById("root");
if (!root) throw new Error("The Core preview root is missing.");
createRoot(root).render(
  <StrictMode>
    <CorePreview />
  </StrictMode>,
);
