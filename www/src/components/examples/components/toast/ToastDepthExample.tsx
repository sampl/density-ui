import { densityDepths } from "density-ui/core";
import { Toast } from "density-ui/react";
import "./ToastOptionsExample.css";

export default function ToastDepthExample() {
  return (
    <div className="toast-options-example">
      {densityDepths.map((depth) => (
        <Toast
          key={depth}
          depth={depth}
          subtitle="Depth sets the surface color."
          title={`Depth ${depth}`}
        />
      ))}
    </div>
  );
}
