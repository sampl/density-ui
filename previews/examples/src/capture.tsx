import "density-ui/core.css";
import "density-ui/themes.css";
import "density-ui/react.css";
import { createRoot } from "react-dom/client";
import { ExampleCapture } from "./ExampleCapture";

const root = document.getElementById("root");
if (!root) throw new Error("The example screenshot root is missing.");
const id =
  new URLSearchParams(window.location.search).get("example") ?? undefined;
createRoot(root).render(<ExampleCapture id={id} />);
