import { Toast, Button } from "density-base-ui";

export default function ToastChildrenEndExample() {
  return <Toast childrenEnd={<Button>View</Button>} title="File uploaded" />;
}
