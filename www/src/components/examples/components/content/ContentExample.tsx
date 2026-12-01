import { Content, View } from "density-ui/react";

export default function ContentExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Content size="sm">
        <h1>Release notes</h1>
        <h2>Typography</h2>
        <h3>Headings</h3>
        <h4>Keep hierarchy clear</h4>
        <h5>Even in dense product surfaces</h5>
        <h6>With a compact final level</h6>
        <p>
          Density components keep compact product text readable inside dense
          panels, previews, and editorial surfaces.{" "}
          <a href="#content">Read more</a> about <code>Content</code>, press{" "}
          <kbd>⌘K</kbd>, or inspect the <samp>ready</samp> status.
        </p>
        <ul>
          <li>Shared spacing for paragraphs and lists</li>
          <li>Theme-aware headings, links, and body copy</li>
        </ul>
        <ol>
          <li>Write the update</li>
          <li>Review it before publishing</li>
        </ol>
        <blockquote>
          Keep rich text readable without making the surrounding product feel
          editorial.
        </blockquote>
        <pre>
          <code>pnpm --filter density-website test</code>
        </pre>
        <figure>
          <img
            alt="Release preview"
            src="data:image/svg+xml,%3C%73vg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 240'%3E%3C/%73vg%3E"
          />
          <figcaption>Release preview image</figcaption>
        </figure>
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Documentation</td>
              <td>Ready</td>
            </tr>
          </tbody>
        </table>
        <hr />
        <video controls aria-label="Release walkthrough" />
        <iframe title="Release preview" />
      </Content>
    </View>
  );
}
