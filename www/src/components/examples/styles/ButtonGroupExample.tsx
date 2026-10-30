import { View } from "density-ui/react";

export default function ButtonGroupExample() {
  return (
    <View align="start" padding={false}>
      <div aria-label="Text alignment">
        <button type="button" data-dn-clickable data-dn-emphasis="primary">
          Left
        </button>
        <button type="button" data-dn-clickable>
          Center
        </button>
        <button type="button" data-dn-clickable>
          Right
        </button>
      </div>
    </View>
  );
}
