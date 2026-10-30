import { Toast } from "density-ui/react";
import "./ToastOptionsExample.css";

export default function ToastSizeExample() {
  return (
    <div className="toast-options-example">
      {(["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const).map(
        (size) => (
          <Toast
            key={size}
            size={size}
            subtitle="Title and Close control follow this size."
            title={`Size: ${size}`}
          />
        ),
      )}
    </div>
  );
}
