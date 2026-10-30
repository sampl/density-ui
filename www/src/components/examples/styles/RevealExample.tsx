import { View } from "density-ui/react";

export default function RevealExample() {
  return (
    <View align="start" padding={false}>
      <div data-dn-reveal>
        <span data-dn-reveal-target="not-hover">Hover to reveal actions</span>
        <button type="button" data-dn-clickable data-dn-reveal-target="hover">
          Edit
        </button>
      </div>
    </View>
  );
}
