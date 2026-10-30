import { Button, ButtonGroup } from "density-ui/react";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

export default function ButtonGroupIconExample() {
  return (
    <ButtonGroup aria-label="Text alignment">
      <Button square aria-label="Align left">
        <AlignLeft aria-hidden="true" size={16} strokeWidth={1.75} />
      </Button>
      <Button square aria-label="Align center">
        <AlignCenter aria-hidden="true" size={16} strokeWidth={1.75} />
      </Button>
      <Button square aria-label="Align right">
        <AlignRight aria-hidden="true" size={16} strokeWidth={1.75} />
      </Button>
    </ButtonGroup>
  );
}
