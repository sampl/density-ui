import { Toast } from "density-base-ui";

export default function ToastContentExample() {
  return (
    <Toast
      childrenEnd={<a href="#view">View</a>}
      childrenStart="✓"
      subtitle="Your file is ready to share."
      title="File uploaded"
    />
  );
}
