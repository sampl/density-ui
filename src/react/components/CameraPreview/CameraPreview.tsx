import {
  useEffect,
  useRef,
  type HTMLAttributes,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { Button } from "../Button/Button";
import { ButtonGroup } from "../ButtonGroup/ButtonGroup";
import { Canvas } from "../Canvas/Canvas";
import { CanvasOverlay } from "../CanvasOverlay/CanvasOverlay";
import { Heading } from "../Heading/Heading";
import "./CameraPreview.css";

export type CameraPreviewProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "title"
> & {
  image: ReactElement;
  title: ReactNode;
  subtitle?: ReactNode;
  childrenStart?: ReactNode;
  childrenEnd?: ReactNode;
  zoomOnHover?: boolean;
  showMediaControls?: boolean;
  playing?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  onRewind?: () => void;
  onFastForward?: () => void;
};

function MediaControlIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

function clearZoom(layer: HTMLDivElement | null) {
  layer?.removeAttribute("data-zoomed");
  layer?.style.removeProperty("transform-origin");
}

export function CameraPreview({
  image,
  title,
  subtitle,
  childrenStart,
  childrenEnd,
  zoomOnHover = false,
  showMediaControls = false,
  playing = false,
  onPlayingChange,
  onRewind,
  onFastForward,
  className,
  ...props
}: CameraPreviewProps) {
  const imageLayer = useRef<HTMLDivElement>(null);
  const mediaControls = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!zoomOnHover) clearZoom(imageLayer.current);
  }, [zoomOnHover]);

  function updatePan(event: PointerEvent<HTMLDivElement>) {
    const layer = imageLayer.current;
    if (!layer || event.pointerType === "touch") return;

    if (
      event.target instanceof Node &&
      mediaControls.current?.contains(event.target)
    ) {
      return;
    }

    const viewport = event.currentTarget;
    const { left, top, width, height } = viewport.getBoundingClientRect();
    if (width <= 0 || height <= 0) return;

    // Moving the transform origin toward an edge brings that edge into view.
    const x = Math.min(1, Math.max(0, (event.clientX - left) / width)) * 100;
    const y = Math.min(1, Math.max(0, (event.clientY - top) / height)) * 100;
    layer.style.transformOrigin = `${x}% ${y}%`;
    layer.setAttribute("data-zoomed", "");
  }

  function resetPan() {
    clearZoom(imageLayer.current);
  }

  return (
    <div
      {...props}
      data-zoom-on-hover={zoomOnHover ? "" : undefined}
      className={["dn-base-ui-camera-preview", className]
        .filter(Boolean)
        .join(" ")}
    >
      <Canvas
        background={null}
        className="dn-base-ui-camera-preview-viewport"
        onPointerEnter={zoomOnHover ? updatePan : undefined}
        onPointerMove={zoomOnHover ? updatePan : undefined}
        onPointerLeave={zoomOnHover ? resetPan : undefined}
        onPointerCancel={zoomOnHover ? resetPan : undefined}
        overlays={
          showMediaControls ? (
            <CanvasOverlay
              ref={mediaControls}
              position="bottom"
              surface="translucent"
            >
              <ButtonGroup size="xs" aria-label="Media controls">
                <Button
                  square
                  appearance="ghost"
                  emphasis="primary"
                  aria-label="Rewind"
                  onClick={onRewind}
                  disabled={!onRewind}
                >
                  <MediaControlIcon path="M12 5 3 12l9 7zm9 0-9 7 9 7z" />
                </Button>
                <Button
                  square
                  appearance="ghost"
                  emphasis="primary"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => onPlayingChange?.(!playing)}
                  disabled={!onPlayingChange}
                >
                  <MediaControlIcon
                    path={
                      playing ? "M6 5h4v14H6zm8 0h4v14h-4z" : "M7 4v16l13-8z"
                    }
                  />
                </Button>
                <Button
                  square
                  appearance="ghost"
                  emphasis="primary"
                  aria-label="Fast forward"
                  onClick={onFastForward}
                  disabled={!onFastForward}
                >
                  <MediaControlIcon path="m3 5 9 7-9 7zm9 0 9 7-9 7z" />
                </Button>
              </ButtonGroup>
            </CanvasOverlay>
          ) : undefined
        }
      >
        <div className="dn-base-ui-camera-preview-caption">
          <Heading
            size="xs"
            title={title}
            subtitle={subtitle}
            childrenStart={childrenStart}
            childrenEnd={childrenEnd}
          />
        </div>
        <div ref={imageLayer} className="dn-base-ui-camera-preview-image">
          {image}
        </div>
      </Canvas>
    </div>
  );
}
