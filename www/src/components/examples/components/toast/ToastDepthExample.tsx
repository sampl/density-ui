import { Toast } from "density-ui/react";
import "./ToastOptionsExample.css";

export default function ToastDepthExample() {
  return (
    <div className="toast-options-example">
      {(["1", "2", "3", "4", "5", "6", "7"] as const).map((depth) => (
        <Toast
          depth={depth}
          key={depth}
          subtitle="Depth controls surface elevation."
          title={`Depth: ${depth}`}
        />
      ))}
    </div>
  );
}
