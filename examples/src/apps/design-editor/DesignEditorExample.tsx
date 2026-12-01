import { examplePortraits } from "../../examplePortraits";
import { StudioMark } from "../StudioMark";
import {
  Avatar,
  Button,
  ButtonGroup,
  Canvas,
  CanvasOverlay,
  Close,
  Field,
  Indicator,
  Text,
  List,
  NumberInput,
  Ruler,
  ScrollArea,
  Select,
  Separator,
  Textarea,
  ToggleGroup,
  Tree,
  View,
  type TreeItem,
} from "density-ui/react";
import {
  ChevronsDownUp,
  Circle,
  Ellipsis,
  Eye,
  Folder,
  Frame,
  Globe,
  Hand,
  Image,
  Lock,
  Maximize2,
  Minimize2,
  MousePointer2,
  PenTool,
  Play,
  Plus,
  Search,
  Square,
  Type,
} from "lucide-react";
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "./design-editor.css";
import "../example-app-root.css";

function LayerLock({ layer }: { layer: string }) {
  return (
    <Button
      square
      size="xs"
      appearance="ghost"
      emphasis="tertiary"
      aria-label={`Lock ${layer}`}
    >
      <Lock aria-hidden="true" size={12} />
    </Button>
  );
}

const layers: TreeItem[] = [
  {
    id: "desktop",
    label: "Desktop",
    childrenStart: <Frame size={14} />,
    chevronPosition: "none",
    children: [
      {
        id: "landscape",
        label: "Landscape",
        childrenStart: <Image size={14} />,
        childrenEnd: <LayerLock layer="Landscape" />,
        chevronPosition: "none",
        children: [
          {
            id: "foreground",
            label: "Foreground",
            childrenStart: <Folder size={14} />,
            chevronPosition: "none",
            children: [
              { id: "shore", label: "Rocky shore" },
              { id: "pines", label: "Pines" },
              { id: "grasses", label: "Shore grasses" },
              { id: "shore-base", label: "Shore silhouette" },
            ],
          },
          {
            id: "lake",
            label: "Alpine lake",
            childrenStart: <Folder size={14} />,
            childrenEnd: <LayerLock layer="Alpine lake" />,
            chevronPosition: "none",
            children: [
              { id: "ripples", label: "Ripples" },
              { id: "reflection", label: "Mountain reflections" },
              { id: "waterline", label: "Waterline mask" },
              { id: "water", label: "Water" },
            ],
          },
          {
            id: "mountains",
            label: "Mountain range",
            childrenStart: <Folder size={14} />,
            chevronPosition: "none",
            children: [
              { id: "foothills", label: "Forested foothills" },
              { id: "snow", label: "Snowfields" },
              { id: "ridge-shadows", label: "Ridge shadows" },
              { id: "ridge", label: "Main ridge" },
              { id: "summits", label: "Distant summits" },
            ],
          },
          {
            id: "sky",
            label: "Sky",
            childrenStart: <Folder size={14} />,
            chevronPosition: "none",
            children: [
              { id: "clouds", label: "High clouds" },
              { id: "glow", label: "Horizon glow" },
              {
                id: "sky-gradient",
                label: "Sky gradient",
                childrenEnd: <LayerLock layer="Sky gradient" />,
              },
            ],
          },
        ],
      },
    ],
  },
];

const pages = ["Exploration", "Website", "Components"];

const assets = [
  "Alpine landscape",
  "Mountain ridge",
  "Snowfield",
  "Lake reflection",
  "Pine silhouette",
  "Sky gradient",
];

function MountainLandscape() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <svg
      className="design-example-landscape"
      viewBox="0 0 720 512"
      role="img"
      aria-label="Illustrated mountain landscape"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor="#668db2" />
          <stop offset=".48" stopColor="#b6c6d3" />
          <stop offset=".7" stopColor="#eed7be" />
          <stop offset="1" stopColor="#e6b89e" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx=".79" cy=".62" r=".56">
          <stop stopColor="#fff1c8" stopOpacity=".86" />
          <stop offset="1" stopColor="#fff1c8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rock`} x2=".3" y2="1">
          <stop stopColor="#748394" />
          <stop offset=".54" stopColor="#48586c" />
          <stop offset="1" stopColor="#293e50" />
        </linearGradient>
        <linearGradient id={`${id}-snow`} x2=".15" y2="1">
          <stop stopColor="#fff0dd" />
          <stop offset="1" stopColor="#96a9bd" />
        </linearGradient>
        <linearGradient id={`${id}-water`} x2=".15" y2="1">
          <stop stopColor="#a9aab0" />
          <stop offset=".25" stopColor="#839da8" />
          <stop offset="1" stopColor="#284e5f" />
        </linearGradient>
        <path
          id={`${id}-lake`}
          d="M0 333Q83 330 139 338T266 340Q329 333 384 338T514 334Q608 327 720 329V512H0Z"
        />
        <clipPath id={`${id}-waterline`}>
          <use href={`#${id}-lake`} />
        </clipPath>
        <path
          id={`${id}-pine`}
          d="M0 0 4 11 2 10 6 18 3 17 8 25 1 24V29H-1V24L-8 25-3 17-6 18-2 10-4 11Z"
        />
      </defs>

      <rect width="720" height="512" fill={paint("sky")} />
      <rect width="720" height="330" fill={paint("glow")} />
      <g fill="#f9e7d8">
        <path
          opacity=".42"
          d="M19 93C71 83 110 84 145 77S242 72 279 64C236 81 187 87 157 86S73 95 19 93Z"
        />
        <path
          opacity=".52"
          d="M423 110C458 98 488 100 524 92S607 88 665 82C620 97 564 103 531 102S468 112 423 110Z"
        />
        <path
          opacity=".3"
          d="M506 130Q586 111 694 114 653 125 608 125T506 130Z"
        />
      </g>

      <g id={`${id}-ridge`}>
        <path
          fill="#8b9bab"
          d="M0 251 49 224 89 180 117 192 147 166 185 204 240 180 278 214 326 180 358 202 404 167 442 199 483 162 520 183 555 151 573 166 590 155 633 193 672 185 720 213V344H0Z"
        />
        <path
          fill="#d5d5d5"
          opacity=".8"
          d="M89 180 117 192 147 166 185 204 154 184 148 191 139 179 119 200 108 193 94 190 70 200ZM483 162 520 183 555 151 573 166 590 155 633 193 599 172 588 178 580 167 570 179 554 163 543 180 529 178 520 191 502 177 480 175 462 181Z"
        />
        <path
          fill={paint("rock")}
          d="M0 273 41 250 69 239 107 202 125 209 153 179 172 182 223 130 248 141 288 103 316 120 346 158 366 163 408 210 448 214 488 251 519 248 562 267 613 253 663 267 720 253V340H0Z"
        />
        <path
          fill="#35495b"
          d="M0 283 69 239 107 202 126 214 114 239 160 211 153 231 195 201 223 130 245 150 227 193 249 176 244 199 288 103 285 153 269 180 286 185 264 232 305 214 329 163 351 189 366 163 405 217 443 247 477 248 510 273V330H0Z"
        />
        <path
          fill={paint("snow")}
          d="M107 202 125 209 153 179 172 182 223 130 248 141 288 103 316 120 346 158 366 163 408 210 369 188 355 184 354 195 340 173 322 160 326 173 306 145 301 165 291 149 275 180 273 159 259 170 264 150 247 158 231 151 222 160 213 157 200 175 187 178 175 193 172 187 160 192 143 195 128 216Z"
        />
        <path
          fill="#f8e9d9"
          d="M224 132 248 141 288 103 316 120 326 133 307 126 293 115 283 130 275 125 255 146 245 145 241 150Z"
        />
        <path
          fill="#a1b4c5"
          d="M173 196 198 183 224 162 208 183 193 190 177 209ZM281 174 294 151 295 167 308 180 300 177 305 196 288 181 275 202ZM340 181 366 204 357 202 370 222 350 204ZM231 202 250 179 244 199 238 204 243 209 226 230Z"
        />
      </g>
      <path
        fill="#526f76"
        d="M0 295Q55 280 110 289L157 270 205 286 234 276 289 298 334 295 374 309 430 290 463 296 511 276 557 292 594 269 653 283 720 260V342H0Z"
      />
      <path
        fill="#35535d"
        d="M0 309 38 291 62 295 96 285 135 290 173 302 221 295 269 313 326 318 388 323 447 316 486 302 530 311 570 294 610 301 656 285 690 291 720 278V345H0Z"
      />

      <use href={`#${id}-lake`} fill={paint("water")} />
      <g clipPath={paint("waterline")}>
        {/* Mirror the ridge at the shoreline and compress its height in the lake. */}
        <use
          href={`#${id}-ridge`}
          transform="translate(0 338) scale(1 -.68) translate(0 -338)"
          opacity=".42"
        />
      </g>
      <g fill="none" stroke="#e4d9cb" strokeLinecap="round">
        <path
          opacity=".54"
          d="M20 353h89m16 0h24m183 1h56m12 0h59m91 5h111M219 391h101m14 0h50m72-15h142m-245 37h81"
        />
        <path
          opacity=".32"
          d="M73 378h116m-65 32h71m219 18h159m-267 20h146m-99 22h71m-164-75h66m217-1h101"
        />
      </g>

      <path
        fill="#304749"
        d="M0 418 30 422 59 418 98 430 127 436 154 450 199 460 240 484 289 512H0ZM720 407 688 411 649 430 623 429 592 445 554 453 525 475 475 489 437 512H720Z"
      />
      <g fill="#203d3d">
        <use href={`#${id}-pine`} transform="translate(13 334) scale(3.4)" />
        <use href={`#${id}-pine`} transform="translate(38 352) scale(2.8)" />
        <use href={`#${id}-pine`} transform="translate(63 365) scale(2.3)" />
        <use href={`#${id}-pine`} transform="translate(87 390) scale(1.5)" />
        <use href={`#${id}-pine`} transform="translate(712 311) scale(4)" />
        <use href={`#${id}-pine`} transform="translate(683 339) scale(3.5)" />
        <use href={`#${id}-pine`} transform="translate(653 363) scale(2.7)" />
        <use href={`#${id}-pine`} transform="translate(626 383) scale(1.9)" />
        <use href={`#${id}-pine`} transform="translate(609 401) scale(1.5)" />
      </g>
      <path
        fill="#50605a"
        d="M0 456 23 447 49 453 62 471 37 480 0 477ZM89 474 105 463 130 471 140 486 119 493 86 490ZM671 463 696 450 720 457V480L696 486 666 478ZM578 487 591 477 614 479 626 493 609 503 578 499Z"
      />
      <path
        fill="none"
        stroke="#79846b"
        strokeLinecap="round"
        d="M25 496l-6-12m10 13 3-16m122 19-4-12m8 11 4-13m490 11 4-16m-1 16 9-11m-118 19 4-11m-8 11-4-9"
      />
    </svg>
  );
}

function SectionHeader({
  title,
  addLabel,
  children,
}: {
  title: string;
  addLabel: string;
  children?: ReactNode;
}) {
  return (
    <View
      orientation="horizontal"
      align="center"
      justify="between"
      padding="none"
    >
      <Text title>{title}</Text>
      <ButtonGroup aria-label={`${title} actions`} size="sm">
        {children}
        <Button
          square
          appearance="ghost"
          emphasis="secondary"
          aria-label={addLabel}
        >
          <Plus size={14} />
        </Button>
      </ButtonGroup>
    </View>
  );
}

function PaintRow({
  color,
  kind,
  children,
}: {
  color: string;
  kind: "Fill" | "Stroke";
  children?: ReactNode;
}) {
  const name = kind.toLowerCase();
  return (
    <View
      className="design-example-paint-row"
      orientation="horizontal"
      align="center"
      padding="none"
      size="sm"
    >
      <Button
        square
        appearance="ghost"
        emphasis="secondary"
        aria-label={`Hide ${name}`}
      >
        <Eye aria-hidden="true" size={14} />
      </Button>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
        <rect width="16" height="16" rx="2" fill={color} />
      </svg>
      <Textarea
        aria-label={`${kind} color`}
        className="design-example-paint-color"
        value={color}
        rows={1}
        readOnly
      />
      {children}
      <Close
        appearance="ghost"
        emphasis="secondary"
        aria-label={`Remove ${name}`}
      />
    </View>
  );
}

function useDesignCanvasRulers() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [rulers, setRulers] = useState({
    width: 1,
    height: 1,
    startX: 0,
    startY: 0,
    unitsPerPixelX: 1,
    unitsPerPixelY: 1,
  });

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;
    const measure = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const canvasBounds = canvas.getBoundingClientRect();
      const frameBounds = frame.getBoundingClientRect();
      if (
        width <= 0 ||
        height <= 0 ||
        canvasBounds.width <= 0 ||
        canvasBounds.height <= 0 ||
        frameBounds.width <= 0 ||
        frameBounds.height <= 0
      )
        return;
      // Bounds include the preview's zoom; ruler lengths use local CSS pixels.
      const scaleX = width / canvasBounds.width;
      const scaleY = height / canvasBounds.height;
      const unitsPerPixelX = 1440 / (frameBounds.width * scaleX);
      const unitsPerPixelY = 1024 / (frameBounds.height * scaleY);
      const next = {
        width,
        height,
        startX:
          -(frameBounds.left - canvasBounds.left) * scaleX * unitsPerPixelX,
        startY: -(frameBounds.top - canvasBounds.top) * scaleY * unitsPerPixelY,
        unitsPerPixelX,
        unitsPerPixelY,
      };
      setRulers((previous) =>
        Object.keys(next).every(
          (key) =>
            previous[key as keyof typeof next] ===
            next[key as keyof typeof next],
        )
          ? previous
          : next,
      );
    };
    measure();
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(measure);
    observer?.observe(canvas);
    observer?.observe(frame);
    if (frame.parentElement) observer?.observe(frame.parentElement);
    return () => observer?.disconnect();
  }, []);

  return { canvasRef, frameRef, rulers };
}

export default function DesignEditorExample() {
  const { canvasRef, frameRef, rulers } = useDesignCanvasRulers();
  const layersId = useId();
  const propertiesId = useId();
  const [{ layers: layersWidth, properties }, setPaneSize] =
    useExamplePaneSizes("design-editor");
  const exportLabelId = useId();

  return (
    <View
      aria-label="Design editor example"
      border="border"
      depth={0}
      padding="none"
      gap="none"
      overflow="auto"
      className="example-app-root design-example-shell"
    >
      <View
        layout="grid"
        className="design-example-workspace"
        padding="none"
        gap="none"
        // eslint-disable-next-line examples/no-raw-styles -- Apply the saved layers width to the responsive workspace grid.
        style={
          {
            "--design-layers-width":
              layersWidth === undefined ? undefined : `${layersWidth}px`,
            "--design-properties-width":
              properties === undefined ? undefined : `${properties}px`,
          } as CSSProperties
        }
      >
        <View
          border="none"
          role="complementary"
          id={layersId}
          aria-label="Layers sidebar"
          overflow="auto"
          depth={0}
          gap="none"
          padding="none"
        >
          <View padding="md" border="none" depth={0}>
            <View
              columns={["auto", "fill", "auto"]}
              layout="grid"
              align="center"
              gap="sm"
              padding="none"
            >
              <StudioMark label="Studio" />
              <View padding="none" align="start" gap="xs">
                <Text title>Website illustrations</Text>
                <Text emphasis="secondary" size="sm">
                  Design team · Draft
                </Text>
              </View>
              <Button
                square
                appearance="ghost"
                emphasis="secondary"
                aria-label="File options"
              >
                <Ellipsis size={16} />
              </Button>
            </View>
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Pages"
            gap="xs"
          >
            <SectionHeader title="Pages" addLabel="Add page">
              <Button
                square
                appearance="ghost"
                emphasis="secondary"
                aria-label="Search pages"
              >
                <Search size={14} />
              </Button>
            </SectionHeader>
            <ScrollArea className="design-example-pages-scroll">
              <List
                items={pages.map((page) => {
                  const current = page === "Website";
                  return {
                    id: page,
                    kind: "action",
                    title: page,
                    active: current,
                    "aria-current": current ? "page" : undefined,
                    childrenStart: (
                      <Indicator
                        size="sm"
                        className={
                          current
                            ? undefined
                            : "design-example-page-indicator-inactive"
                        }
                      />
                    ),
                  };
                })}
              />
            </ScrollArea>
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Layers"
            gap="sm"
            className="design-example-layers"
          >
            <SectionHeader title="Layers" addLabel="Add layer">
              <Button
                square
                appearance="ghost"
                emphasis="secondary"
                aria-label="Collapse all layers"
              >
                <ChevronsDownUp size={14} />
              </Button>
            </SectionHeader>
            <ScrollArea className="design-example-layer-scroll">
              <Tree
                aria-label="Design layers"
                items={layers}
                expandedIds={[
                  "desktop",
                  "landscape",
                  "foreground",
                  "lake",
                  "mountains",
                  "sky",
                ]}
                selectedId="desktop"
                padding="lg"
                size="sm"
              />
            </ScrollArea>
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Assets"
            gap="xs"
          >
            <Text title>Assets</Text>
            <ScrollArea className="design-example-assets-scroll">
              <List
                items={assets.map((asset) => ({
                  id: asset,
                  title: asset,
                  childrenStart: <Image size={14} aria-hidden="true" />,
                }))}
              />
            </ScrollArea>
          </View>
        </View>
        <ExampleResizeRail
          label="Resize layers sidebar"
          controls={layersId}
          orientation="vertical"
          controlledSide="before"
          minRem={12}
          otherMinRem={24}
          onResize={(width) => setPaneSize("layers", width)}
        />
        <View
          className="design-example-canvas"
          layout="grid"
          columns={["auto", "fill"]}
          rows={["auto", "fill"]}
          padding="none"
          gap="none"
          overflow="hidden"
        >
          <View padding="none" depth={-1} />
          <Ruler
            label="Horizontal design ruler"
            length={rulers.width}
            start={rulers.startX}
            unitsPerPixel={rulers.unitsPerPixelX}
            emphasis="tertiary"
            depth={-1}
            size="xs"
          />
          <Ruler
            label="Vertical design ruler"
            orientation="vertical"
            length={rulers.height}
            start={rulers.startY}
            unitsPerPixel={rulers.unitsPerPixelY}
            emphasis="tertiary"
            depth={-1}
            size="xs"
          />
          <Canvas
            ref={canvasRef}
            aria-label="Website design canvas"
            depth={-1}
            background="dots"
            overlays={
              <>
                <CanvasOverlay
                  position="bottom"
                  padding="md"
                  surface="translucent"
                >
                  <View
                    orientation="horizontal"
                    padding="none"
                    gap="xs"
                    justify="center"
                    wrap
                  >
                    <Button
                      square
                      aria-label="Selection tool"
                      emphasis="secondary"
                    >
                      <MousePointer2 size={20} />
                    </Button>
                    <Button
                      square
                      aria-label="Hand tool"
                      appearance="ghost"
                      emphasis="primary"
                    >
                      <Hand size={20} />
                    </Button>
                    <Button
                      square
                      aria-label="Frame tool"
                      appearance="ghost"
                      emphasis="primary"
                    >
                      <Frame size={20} />
                    </Button>
                    <Button
                      square
                      aria-label="Rectangle tool"
                      appearance="ghost"
                      emphasis="primary"
                    >
                      <Square size={20} />
                    </Button>
                    <Button
                      square
                      aria-label="Pen tool"
                      appearance="ghost"
                      emphasis="primary"
                    >
                      <PenTool size={20} />
                    </Button>
                    <Button
                      square
                      aria-label="Text tool"
                      appearance="ghost"
                      emphasis="primary"
                    >
                      <Type size={20} />
                    </Button>
                    <Button
                      square
                      aria-label="Comment tool"
                      appearance="ghost"
                      emphasis="primary"
                    >
                      <Circle size={20} />
                    </Button>
                  </View>
                </CanvasOverlay>
                <CanvasOverlay position="top-right" padding="none">
                  <Select
                    aria-label="Canvas zoom"
                    value="75"
                    readOnly
                    appearance="ghost"
                    emphasis="primary"
                    items={[
                      { value: "75", title: "75%" },
                      { value: "100", title: "100%" },
                      { value: "fit", title: "Fit canvas" },
                    ]}
                  />
                </CanvasOverlay>
              </>
            }
          >
            <View className="design-example-frame-wrap" padding="none" gap="sm">
              <Text size="sm" emphasis="secondary">
                Desktop · 1440 × 1024
              </Text>
              <View
                ref={frameRef}
                className="design-example-frame"
                padding="none"
                gap="none"
                border="border"
                depth={1}
              >
                <MountainLandscape />
              </View>
            </View>
          </Canvas>
        </View>
        <ExampleResizeRail
          label="Resize properties sidebar"
          controls={propertiesId}
          orientation="vertical"
          controlledSide="after"
          minRem={14}
          otherMinRem={24}
          onResize={(width) => setPaneSize("properties", width)}
        />
        <View
          border="none"
          role="complementary"
          id={propertiesId}
          aria-label="Properties sidebar"
          overflow="auto"
          depth={0}
          gap="none"
          padding="none"
        >
          <View padding="md" border="none" depth={0} gap="lg">
            <View
              orientation="horizontal"
              align="center"
              justify="between"
              padding="none"
            >
              <Button
                square
                appearance="ghost"
                emphasis="primary"
                aria-label="Present design"
              >
                <Play aria-hidden="true" size={15} fill="currentColor" />
              </Button>
              <View
                orientation="horizontal"
                align="center"
                justify="end"
                padding="none"
                gap="xs"
                size="sm"
              >
                <Button emphasis="secondary">Share</Button>
                <Button emphasis="primary">
                  <Globe aria-hidden="true" size={14} />
                  Publish
                </Button>
                <Avatar
                  role="img"
                  aria-label="Sam Pierce Lolla"
                  alt="Sam Pierce Lolla"
                  fallback="SPL"
                  size="sm"
                  src={examplePortraits[3].src}
                />
              </View>
            </View>
            <View orientation="horizontal" padding="none">
              <Button emphasis="secondary">Design</Button>
              <Button appearance="ghost" emphasis="secondary">
                Prototype
              </Button>
            </View>
            <View padding="none" gap="sm">
              <Text title>Desktop</Text>
              <Text emphasis="secondary" size="sm">
                Frame
              </Text>
            </View>
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Position"
          >
            <Text title>Position</Text>
            <View layout="grid" columns={2} padding="none">
              <Field label="X" orientation="horizontal" size="sm">
                <NumberInput
                  size="sm"
                  value={0}
                  onValueChange={() => {}}
                  readOnly
                  childrenEnd="px"
                />
              </Field>
              <Field label="Y" orientation="horizontal" size="sm">
                <NumberInput
                  size="sm"
                  value={80}
                  onValueChange={() => {}}
                  readOnly
                  childrenEnd="px"
                />
              </Field>
            </View>
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Layout"
          >
            <Text title>Layout</Text>
            <View layout="grid" columns={2} padding="none">
              <Field label="W" orientation="horizontal" size="sm">
                <NumberInput
                  size="sm"
                  value={1440}
                  onValueChange={() => {}}
                  readOnly
                  childrenEnd="px"
                />
              </Field>
              <Field label="H" orientation="horizontal" size="sm">
                <NumberInput
                  size="sm"
                  value={1024}
                  onValueChange={() => {}}
                  readOnly
                  childrenEnd="px"
                />
              </Field>
            </View>
            <ToggleGroup
              aria-label="Resizing"
              size="sm"
              value={["fixed"]}
              items={[
                {
                  value: "fixed",
                  label: <Square aria-hidden="true" size={14} />,
                  "aria-label": "Fixed size",
                },
                {
                  value: "hug",
                  label: <Minimize2 aria-hidden="true" size={14} />,
                  "aria-label": "Hug contents",
                },
                {
                  value: "fill",
                  label: <Maximize2 aria-hidden="true" size={14} />,
                  "aria-label": "Fill container",
                },
              ]}
            />
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Appearance"
          >
            <Text title>Appearance</Text>
            <Field label="Opacity" orientation="horizontal" size="sm">
              <NumberInput
                size="sm"
                min={0}
                max={100}
                value={100}
                onValueChange={() => {}}
                readOnly
                childrenEnd="%"
              />
            </Field>
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Fill"
          >
            <SectionHeader title="Fill" addLabel="Add fill" />
            <PaintRow kind="Fill" color="#B6C6D3" />
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Stroke"
          >
            <SectionHeader title="Stroke" addLabel="Add stroke" />
            <PaintRow kind="Stroke" color="#293E50">
              <NumberInput
                aria-label="Stroke width"
                className="design-example-stroke-width"
                size="sm"
                value={1}
                onValueChange={() => {}}
                readOnly
                childrenEnd="px"
              />
            </PaintRow>
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Effects"
          >
            <SectionHeader title="Effects" addLabel="Add effect" />
            <Text emphasis="tertiary" size="sm">
              No effects
            </Text>
          </View>
          <Separator />
          <View
            padding="md"
            border="none"
            depth={0}
            role="group"
            aria-label="Export"
          >
            <Text title>Export</Text>
            {[1, 2].map((scale) => (
              <View
                key={scale}
                columns={["fill", "fill", "auto"]}
                layout="grid"
                align="center"
                padding="none"
                size="sm"
              >
                <Text hidden id={`${exportLabelId}-format-${scale}`}>
                  Export format {scale}
                </Text>
                <Select
                  aria-labelledby={`${exportLabelId}-format-${scale}`}
                  value="png"
                  readOnly
                  items={[
                    { value: "png", title: "PNG" },
                    { value: "jpg", title: "JPG" },
                    { value: "svg", title: "SVG" },
                  ]}
                />
                <Text hidden id={`${exportLabelId}-scale-${scale}`}>
                  Export scale {scale}
                </Text>
                <Select
                  aria-labelledby={`${exportLabelId}-scale-${scale}`}
                  value={String(scale)}
                  readOnly
                  items={[
                    { value: "1", title: "1x" },
                    { value: "2", title: "2x" },
                    { value: "3", title: "3x" },
                  ]}
                />
                <Close
                  appearance="ghost"
                  emphasis="secondary"
                  aria-label={`Remove export ${scale}`}
                />
              </View>
            ))}
            <Button size="sm" emphasis="secondary">
              Export Desktop
            </Button>
          </View>
        </View>
      </View>
    </View>
  );
}
