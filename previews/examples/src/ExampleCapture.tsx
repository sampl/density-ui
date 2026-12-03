import { allExamples } from "density-examples";
import "./capture.css";

export function ExampleCapture({ id }: { id?: string }) {
  const example = id
    ? allExamples.find((candidate) => candidate.id === id)
    : allExamples[0];
  if (!example) return <p>Unknown example: {id}</p>;
  const Component = example.component;

  return (
    <>
      <script id="example-capture-catalog" type="application/json">
        {JSON.stringify(
          allExamples.map(({ id, secret }) => ({
            id,
            secret: Boolean(secret),
          })),
        )}
      </script>
      <div
        className="example-capture"
        data-example-capture={example.id}
        data-dn-theme={example.defaultTheme}
      >
        <Component />
      </div>
    </>
  );
}
