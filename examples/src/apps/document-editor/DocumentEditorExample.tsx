// cspell:ignore Pilcrow
import { useId, useLayoutEffect, useRef, useState } from "react";
import {
  Avatar,
  Button,
  Content,
  Ruler,
  ScrollArea,
  Select,
  Separator,
  Slider,
  Text,
  Toggle,
  View,
  Window,
} from "density-ui/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Clipboard,
  Copy,
  Eye,
  Scissors,
  Highlighter,
  Italic,
  Image,
  Link,
  List,
  ListOrdered,
  MessageSquare,
  Pencil,
  Pilcrow,
  Printer,
  Redo2,
  RemoveFormatting,
  Table2,
  Underline,
  Undo2,
} from "lucide-react";
import { examplePortraits } from "../../examplePortraits";
import "../example-app-root.css";
import "./document-editor.css";

function DocumentToolbar({
  mode,
  onModeChange,
}: {
  mode: string;
  onModeChange: (value: string) => void;
}) {
  const [fontFamily, setFontFamily] = useState("Arial");
  const [fontSize, setFontSize] = useState("11");
  const [paragraphStyle, setParagraphStyle] = useState("normal");
  const [formatting, setFormatting] = useState({
    bold: true,
    italic: false,
    underline: false,
  });
  const [alignment, setAlignment] = useState("left");
  return (
    <View
      role="group"
      aria-label="Document editing toolbar"
      emphasis="secondary"
      layout="grid"
      columns={["fill", "auto"]}
      align="center"
      flex="fixed"
      padding="sm"
      gap="sm"
      border="block-end"
    >
      <ScrollArea
        role="region"
        aria-label="Formatting tools"
        orientation="horizontal"
        showFades
        fadeDepth={0}
        scrollbarVisibility="none"
      >
        <View
          layout="grid"
          columns={["max-content"]}
          padding={false}
          gap="none"
        >
          <View
            orientation="horizontal"
            flex="fixed"
            width="auto"
            padding={false}
            gap="sm"
            align="center"
          >
            <Select
              aria-label="Paragraph style"
              value={paragraphStyle}
              onValueChange={(value) =>
                typeof value === "string" && setParagraphStyle(value)
              }
              size="sm"
              items={[
                { value: "normal", title: "Normal" },
                { value: "heading-1", title: "Heading 1" },
                { value: "heading-2", title: "Heading 2" },
                { value: "heading-3", title: "Heading 3" },
                { value: "quote", title: "Quote" },
                { value: "small-text", title: "Small text" },
              ]}
            />
            <Select
              aria-label="Font family"
              value={fontFamily}
              onValueChange={(value) =>
                typeof value === "string" && setFontFamily(value)
              }
              size="sm"
              items={["Arial", "Georgia", "Times New Roman", "Courier New"].map(
                (font) => ({ value: font, title: font }),
              )}
            />
            <Select
              aria-label="Font size"
              value={fontSize}
              onValueChange={(value) =>
                typeof value === "string" && setFontSize(value)
              }
              size="sm"
              items={[
                8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72,
              ].map((size) => ({ value: String(size), title: String(size) }))}
            />
            <Separator orientation="vertical" padding="none" />
            <View
              role="group"
              aria-label="Text formatting"
              orientation="horizontal"
              width="auto"
              flex="fixed"
              padding={false}
              gap="2xs"
            >
              <Toggle
                aria-label="Bold"
                pressed={formatting.bold}
                onPressedChange={(pressed) =>
                  setFormatting((current) => ({ ...current, bold: pressed }))
                }
                size="sm"
                square
                appearance="ghost"
              >
                <Bold size={16} aria-hidden="true" />
              </Toggle>
              <Toggle
                aria-label="Italic"
                pressed={formatting.italic}
                onPressedChange={(pressed) =>
                  setFormatting((current) => ({ ...current, italic: pressed }))
                }
                size="sm"
                square
                appearance="ghost"
              >
                <Italic size={16} aria-hidden="true" />
              </Toggle>
              <Toggle
                aria-label="Underline"
                pressed={formatting.underline}
                onPressedChange={(pressed) =>
                  setFormatting((current) => ({
                    ...current,
                    underline: pressed,
                  }))
                }
                size="sm"
                square
                appearance="ghost"
              >
                <Underline size={16} aria-hidden="true" />
              </Toggle>
            </View>
            <Separator orientation="vertical" padding="none" />
            <Button aria-label="Cut" appearance="ghost" size="sm" square>
              <Scissors size={16} aria-hidden="true" />
            </Button>
            <Button aria-label="Copy" appearance="ghost" size="sm" square>
              <Copy size={16} aria-hidden="true" />
            </Button>
            <Button aria-label="Paste" appearance="ghost" size="sm" square>
              <Clipboard size={16} aria-hidden="true" />
            </Button>
            <Separator orientation="vertical" padding="none" />
            <View
              role="group"
              aria-label="Paragraph alignment"
              orientation="horizontal"
              width="auto"
              flex="fixed"
              padding={false}
              gap="2xs"
            >
              <Toggle
                aria-label="Align left"
                pressed={alignment === "left"}
                onPressedChange={(pressed) => pressed && setAlignment("left")}
                size="sm"
                square
                appearance="ghost"
              >
                <AlignLeft size={16} aria-hidden="true" />
              </Toggle>
              <Toggle
                aria-label="Align center"
                pressed={alignment === "center"}
                onPressedChange={(pressed) => pressed && setAlignment("center")}
                size="sm"
                square
                appearance="ghost"
              >
                <AlignCenter size={16} aria-hidden="true" />
              </Toggle>
              <Toggle
                aria-label="Align right"
                pressed={alignment === "right"}
                onPressedChange={(pressed) => pressed && setAlignment("right")}
                size="sm"
                square
                appearance="ghost"
              >
                <AlignRight size={16} aria-hidden="true" />
              </Toggle>
            </View>
            <Separator orientation="vertical" padding="none" />
            <Button
              aria-label="Bulleted list"
              appearance="ghost"
              size="sm"
              square
            >
              <List size={16} aria-hidden="true" />
            </Button>
            <Button
              aria-label="Numbered list"
              appearance="ghost"
              size="sm"
              square
            >
              <ListOrdered size={16} aria-hidden="true" />
            </Button>
            <Separator orientation="vertical" padding="none" />
            <Button aria-label="Undo" appearance="ghost" size="sm" square>
              <Undo2 size={16} aria-hidden="true" />
            </Button>
            <Button aria-label="Redo" appearance="ghost" size="sm" square>
              <Redo2 size={16} aria-hidden="true" />
            </Button>
            <Separator orientation="vertical" padding="none" />
            <Button
              aria-label="Insert image"
              appearance="ghost"
              size="sm"
              square
            >
              <Image size={16} aria-hidden="true" />
            </Button>
            <Button
              aria-label="Insert table"
              appearance="ghost"
              size="sm"
              square
            >
              <Table2 size={16} aria-hidden="true" />
            </Button>
            <Separator orientation="vertical" padding="none" />
            <Button
              aria-label="Highlight color"
              appearance="ghost"
              size="sm"
              square
            >
              <Highlighter size={16} aria-hidden="true" />
            </Button>
            <Separator orientation="vertical" padding="none" />
            <Button
              aria-label="Insert link"
              appearance="ghost"
              size="sm"
              square
            >
              <Link size={16} aria-hidden="true" />
            </Button>
            <Button
              aria-label="Show paragraph marks"
              appearance="ghost"
              size="sm"
              square
            >
              <Pilcrow size={16} aria-hidden="true" />
            </Button>
            <Button aria-label="Print" appearance="ghost" size="sm" square>
              <Printer size={16} aria-hidden="true" />
            </Button>
            <Separator orientation="vertical" padding="none" />
            <Button
              aria-label="Clear formatting"
              appearance="ghost"
              size="sm"
              square
            >
              <RemoveFormatting size={16} aria-hidden="true" />
            </Button>
          </View>
        </View>
      </ScrollArea>
      <View
        orientation="horizontal"
        align="center"
        width="auto"
        padding={false}
        gap="sm"
      >
        <Select
          aria-label="Document mode"
          size="sm"
          appearance="outline"
          emphasis="secondary"
          value={mode}
          onValueChange={(value) =>
            typeof value === "string" && onModeChange(value)
          }
          items={[
            {
              value: "editing",
              title: "Editing",
              childrenStart: <Pencil size={14} aria-hidden="true" />,
            },
            {
              value: "suggesting",
              title: "Suggesting",
              childrenStart: <MessageSquare size={14} aria-hidden="true" />,
            },
            {
              value: "viewing",
              title: "Viewing",
              childrenStart: <Eye size={14} aria-hidden="true" />,
            },
          ]}
        />
      </View>
    </View>
  );
}

function DocumentComments() {
  return (
    <View
      role="complementary"
      aria-label="Document annotations"
      flex="fixed"
      padding={false}
      gap="3xl"
      // eslint-disable-next-line examples/no-raw-styles -- Keep annotation threads readable beside the document because View has no length-based width prop.
      style={{ width: "18rem" }}
    >
      <View
        role="group"
        aria-label="Interview planning comments"
        depth={0}
        border="border"
        radius="md"
        padding="md"
        gap="md"
      >
        <View orientation="horizontal" align="center" padding={false} gap="sm">
          <Avatar
            alt=""
            aria-hidden="true"
            fallback="JL"
            src={examplePortraits[3].src}
            size="xs"
          />
          <View
            orientation="horizontal"
            align="center"
            padding={false}
            gap="sm"
            wrap
          >
            <Text title size="sm" wrap={false}>
              Jordan Lee
            </Text>
            <Text size="xs" emphasis="tertiary" wrap={false}>
              9:42 am
            </Text>
          </View>
        </View>
        {/* A zero-height spacer doubles only the gap below the author header. */}
        <View aria-hidden="true" padding={false} flex="fixed" />
        <Content as="div" size="2xs" className="document-editor-comment-quote">
          <blockquote>
            <Text size="sm" emphasis="tertiary">
              “A calmer workspace”
            </Text>
          </blockquote>
        </Content>
        <View padding={false} gap="none">
          <Text size="sm">
            Could we include the support team in the first round of interviews?
          </Text>
          <View aria-hidden="true" padding="sm" flex="fixed" />
          <View orientation="horizontal" padding={false} gap="none">
            <View aria-hidden="true" width="auto" flex="fixed" padding="sm" />
            <View
              role="group"
              aria-label="Reply from Mira Chen"
              flex="fill"
              padding={false}
              gap="md"
            >
              <View
                orientation="horizontal"
                align="center"
                padding={false}
                gap="sm"
              >
                <Avatar
                  alt=""
                  aria-hidden="true"
                  fallback="MC"
                  src={examplePortraits[0].src}
                  size="2xs"
                />
                <View
                  orientation="horizontal"
                  align="center"
                  padding={false}
                  gap="sm"
                  wrap
                >
                  <Text title size="sm" wrap={false}>
                    Mira Chen
                  </Text>
                  <Text size="xs" emphasis="tertiary" wrap={false}>
                    Just now
                  </Text>
                </View>
              </View>
              <View aria-hidden="true" padding={false} flex="fixed" />
              <Text size="sm">
                Yes. I have added two support sessions to the research plan.
              </Text>
            </View>
          </View>
        </View>
        <Button appearance="ghost" emphasis="secondary" size="sm">
          Reply
        </Button>
      </View>
      <View
        role="group"
        aria-label="Success criteria comment"
        depth={0}
        border="border"
        radius="md"
        padding="md"
        gap="md"
      >
        <View orientation="horizontal" align="center" padding={false} gap="sm">
          <Avatar
            alt=""
            aria-hidden="true"
            fallback="AP"
            src={examplePortraits[1].src}
            size="xs"
          />
          <View
            orientation="horizontal"
            align="center"
            padding={false}
            gap="sm"
            wrap
          >
            <Text title size="sm" wrap={false}>
              Alex Park
            </Text>
            <Text size="xs" emphasis="tertiary" wrap={false}>
              Yesterday
            </Text>
          </View>
        </View>
        <View aria-hidden="true" padding={false} flex="fixed" />
        <Content as="div" size="2xs" className="document-editor-comment-quote">
          <blockquote>
            <Text size="sm" emphasis="tertiary">
              “How we will know it helps”
            </Text>
          </blockquote>
        </Content>
        <Text size="sm">
          Let’s capture how long each task takes so we can compare the next
          prototype.
        </Text>
        <Button appearance="ghost" emphasis="secondary" size="sm">
          Reply
        </Button>
      </View>
    </View>
  );
}

export default function DocumentEditorExample() {
  const zoomLabelId = useId();
  const [zoom, setZoom] = useState(100);
  const [mode, setMode] = useState("editing");
  const viewportRef = useRef<HTMLDivElement>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 1, height: 1 });
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const measure = () => {
      const width = viewport.clientWidth;
      const height = viewport.clientHeight;
      if (width <= 0 || height <= 0) return;
      setCanvasSize((previous) =>
        previous.width === width && previous.height === height
          ? previous
          : { width, height },
      );
    };
    measure();
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(measure);
    observer?.observe(viewport);
    return () => observer?.disconnect();
  }, []);
  return (
    <Window
      aria-label="Document editor example"
      className="example-app-root"
      depth={0}
      border="border"
      padding={false}
      osControls="windows"
      header={
        <View
          orientation="horizontal"
          align="center"
          padding={false}
          gap="none"
        >
          <View
            orientation="horizontal"
            align="center"
            justify="center"
            flex="fill"
            padding={false}
            gap="sm"
          >
            <Button
              appearance="ghost"
              emphasis="secondary"
              size="sm"
              showChevron
            >
              Project brief
            </Button>
          </View>
        </View>
      }
    >
      <DocumentToolbar mode={mode} onModeChange={setMode} />
      <View orientation="horizontal" flex="fill" padding={false} gap="none">
        <View
          role="main"
          aria-label="Document canvas"
          flex="fill"
          layout="grid"
          columns={["auto", "fill"]}
          rows={["auto", "fill"]}
          padding={false}
          gap="none"
        >
          <View
            depth={-1}
            padding={false}
            border={["block-end", "inline-end"]}
          />
          <Ruler
            label="Horizontal canvas ruler"
            emphasis="tertiary"
            depth={-1}
            length={canvasSize.width}
            unitsPerPixel={1 / 96}
            unit="in"
            size="xs"
          />
          <Ruler
            label="Vertical canvas ruler"
            emphasis="tertiary"
            depth={-1}
            orientation="vertical"
            length={canvasSize.height}
            unitsPerPixel={1 / 96}
            unit="in"
            size="xs"
          />
          <View
            ref={viewportRef}
            role="region"
            aria-label="Document scroll area"
            depth={-2}
            flex="fill"
            scroll
            padding={false}
            gap="none"
          >
            <View
              layout="grid"
              columns={["fill", "max-content", "fill"]}
              align="start"
              gap="none"
              padding={false}
              // eslint-disable-next-line examples/no-raw-styles -- Give the paper and annotations a three-rem surround because View padding props stop at one rem.
              style={{ padding: "calc(var(--dn-size-current-gap) * 8)" }}
            >
              <View aria-hidden="true" padding={false} />
              <View
                orientation="horizontal"
                width="auto"
                padding={false}
                gap="none"
                align="start"
              >
                <View
                  width="auto"
                  flex="fixed"
                  depth={1}
                  border="border"
                  padding={false}
                  gap="lg"
                  // eslint-disable-next-line examples/no-raw-styles -- Give the paper more than twice its former inset because View padding props stop at one rem.
                  style={{
                    paddingBlockStart: "calc(var(--dn-size-current-gap) * 9)",
                    paddingInline: "calc(var(--dn-size-current-gap) * 9)",
                    paddingBlockEnd: "calc(var(--dn-size-current-gap) * 6)",
                  }}
                >
                  <Content aria-label="Project brief document" size="lg">
                    <br aria-hidden="true" />
                    <h1>A calmer workspace</h1>
                    <p>
                      A project brief for bringing files, decisions, and daily
                      work into one clear place.
                    </p>
                    <h2>Why this matters</h2>
                    <p>
                      Good work needs room to focus. Today, project context
                      lives across too many places, making it hard to know what
                      changed and where to begin. We want every team member to
                      open their workspace and see a clear next step.
                    </p>
                    <h2>What we will deliver</h2>
                    <ul>
                      <li>
                        <strong>A useful home.</strong> Bring current projects
                        and recent documents together.
                      </li>
                      <li>
                        <strong>Clear ownership.</strong> Show who is
                        responsible and what needs a decision.
                      </li>
                      <li>
                        <strong>Fewer interruptions.</strong> Keep updates close
                        to the work they describe.
                      </li>
                    </ul>
                    <h2>How we will know it helps</h2>
                    <p>
                      Ask participants to find their next task, locate a recent
                      decision, and share the right document. Use what they do
                      and where they pause to guide the next round of
                      improvements.
                    </p>
                    <h2>Research approach</h2>
                    <p>
                      Start with six short interviews across product,
                      engineering, and support. Ask each person to walk through
                      a recent project using the tools they already have. Record
                      where context was missing, which updates helped, and how
                      they decided what to work on next.
                    </p>
                    <p>
                      Turn those observations into a small set of tasks for the
                      prototype. Invite the same participants back so we can
                      compare their experience and separate familiar habits from
                      changes that make the work easier.
                    </p>
                    <h2>Working agreements</h2>
                    <p>
                      Keep the research notes and design decisions in the
                      project folder. Each decision should include the question,
                      the options we considered, and the reason for the choice.
                      Review open questions together every Thursday and give
                      each one an owner before the meeting ends.
                    </p>
                    <h2>Risks and constraints</h2>
                    <p>
                      The first prototype should use a small, realistic project
                      rather than a complete workspace. We need enough detail to
                      test navigation and ownership without asking participants
                      to learn a new system. Keep existing file permissions and
                      team routines visible in the scenarios.
                    </p>
                    <h2>Open questions</h2>
                    <p>
                      Which updates deserve a place on the home screen, and
                      which belong inside a project? How should completed work
                      leave the daily view? Bring examples to the next review
                      and agree on the smallest experiment that can answer each
                      question.
                    </p>
                  </Content>
                </View>
                <View
                  aria-hidden="true"
                  width="auto"
                  flex="fixed"
                  padding="md"
                />
                <DocumentComments />
              </View>
              <View aria-hidden="true" padding={false} />
            </View>
          </View>
        </View>
      </View>
      <View
        orientation="horizontal"
        justify="between"
        align="center"
        flex="fixed"
        depth={-1}
        padding="sm"
        border="block-start"
        gap="sm"
        wrap
      >
        <Text size="xs" emphasis="tertiary">
          Page 1 of 1 · English (US)
        </Text>
        <View
          role="group"
          aria-label="Document zoom controls"
          orientation="horizontal"
          align="center"
          width="auto"
          padding={false}
          gap="sm"
        >
          <Text size="xs" emphasis="tertiary">
            {zoom}%
          </Text>
          <Text id={zoomLabelId} hidden>
            Document zoom range
          </Text>
          <Slider
            aria-labelledby={zoomLabelId}
            min={50}
            max={200}
            step={25}
            value={zoom}
            onValueChange={(value) =>
              setZoom(Array.isArray(value) ? value[0] : value)
            }
            size="2xs"
            emphasis="tertiary"
            showFill={false}
            // eslint-disable-next-line examples/no-raw-styles -- Keep the footer range compact because Slider has no width prop.
            style={{ width: "6rem" }}
          />
        </View>
      </View>
    </Window>
  );
}
