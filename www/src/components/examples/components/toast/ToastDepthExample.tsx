import { Toast } from "density-ui/react";
import "./ToastOptionsExample.css";

export default function ToastDepthExample() {
  return (
    <div className="toast-options-example">
      <Toast
        depth={-2}
        subtitle="Depth sets the surface color."
        title="Depth -2"
      />
      <Toast
        depth={-1}
        subtitle="Depth sets the surface color."
        title="Depth -1"
      />
      <Toast
        depth={0}
        subtitle="Depth sets the surface color."
        title="Depth 0"
      />
      <Toast
        depth={1}
        subtitle="Depth sets the surface color."
        title="Depth 1"
      />
      <Toast
        depth={2}
        subtitle="Depth sets the surface color."
        title="Depth 2"
      />
    </div>
  );
}
