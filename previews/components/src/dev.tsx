import "density-ui/core.css";
import "density-ui/themes.css";
import "density-ui/react.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Gallery } from "./Gallery";

const rootElement = document.getElementById("root");
if (!rootElement)
  throw new Error("The Density Base UI gallery root is missing.");
createRoot(rootElement).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);
