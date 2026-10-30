import "density-ui/core.css";
import "density-ui/react.css";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Checkbox } from "density-ui/react";
import { allExamples } from "./index";
import "./dev.css";

function ExampleBrowser() {
  const [selectedExampleId, setSelectedExampleId] = useState(
    allExamples[0]?.id,
  );
  const [isDarkMode, setIsDarkMode] = useState(true);
  const selectedExample = allExamples.find(
    (example) => example.id === selectedExampleId,
  );
  const liveExamples = allExamples.filter((example) => !example.secret);
  const secretExamples = allExamples.filter((example) => example.secret);

  if (!selectedExample) {
    return <p>No examples are registered.</p>;
  }

  const SelectedExample = selectedExample.component;

  return (
    <main className="example-browser">
      <aside className="example-list" aria-label="Examples">
        <Checkbox checked={isDarkMode} onCheckedChange={setIsDarkMode}>
          Dark mode
        </Checkbox>
        <section
          className="example-list-section"
          aria-labelledby="live-examples"
        >
          <div className="example-list-items">
            {liveExamples.map((example) => (
              <button
                aria-pressed={example.id === selectedExampleId}
                className="example-list-item"
                key={example.id}
                onClick={() => setSelectedExampleId(example.id)}
                type="button"
              >
                <span className="example-list-item-title">{example.title}</span>
              </button>
            ))}
          </div>
        </section>
        <section
          className="example-list-section"
          aria-labelledby="secret-examples"
        >
          <h2 id="secret-examples">Secret</h2>
          <div className="example-list-items">
            {secretExamples.map((example) => (
              <button
                aria-pressed={example.id === selectedExampleId}
                className="example-list-item"
                key={example.id}
                onClick={() => setSelectedExampleId(example.id)}
                type="button"
              >
                <span className="example-list-item-title">{example.title}</span>
              </button>
            ))}
          </div>
        </section>
      </aside>
      <section
        aria-label={selectedExample.title}
        className="example-preview"
        data-dn-color-mode={isDarkMode ? "dark" : "light"}
      >
        <SelectedExample />
      </section>
    </main>
  );
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The Density examples root element is missing.");
}

createRoot(rootElement).render(
  <StrictMode>
    <ExampleBrowser />
  </StrictMode>,
);
