import { Toast } from "density-base-ui";
import { Check } from "lucide-react";

export default function ToastChildrenStartExample() {
  return (
    <Toast
      childrenStart={<Check aria-hidden="true" size={16} />}
      title="File uploaded"
    />
  );
}
