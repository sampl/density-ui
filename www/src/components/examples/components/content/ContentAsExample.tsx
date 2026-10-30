import { Content, Skeleton } from "density-ui/react";

export default function ContentAsExample() {
  return (
    <Content as="article">
      <h3>Article content</h3>
      <p>Content can render as a semantic element.</p>
      <Skeleton style={{ height: "5rem", width: "100%" }} />
    </Content>
  );
}
