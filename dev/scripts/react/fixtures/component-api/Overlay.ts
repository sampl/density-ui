type NativeOverlayProps = { id?: string };

export type OverlayProps = NativeOverlayProps & {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Overlay({ onOpenChange, open }: OverlayProps) {
  return { onOpenChange, open };
}
