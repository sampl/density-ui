import { Toast, Button } from "density-ui/react";

export default function ToastChildrenEndExample() {
  return <Toast childrenEnd={<Button>View</Button>} title="File uploaded" />;
}
