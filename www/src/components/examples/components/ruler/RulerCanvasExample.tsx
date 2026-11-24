import { useState } from "react";
import { NumberInput, Ruler, Text, View } from "density-ui/react";

export default function RulerCanvasExample() {
  const [unitsPerPixel, setUnitsPerPixel] = useState(1);
  const [start, setStart] = useState(0);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

  return (
    <View padding={false} gap="lg">
      <View orientation="horizontal" padding={false} wrap align="end">
        <NumberInput
          label="Units per pixel"
          value={unitsPerPixel}
          min={0.1}
          max={10}
          step={0.1}
          onValueChange={(value) => setUnitsPerPixel(value ?? 1)}
        />
        <NumberInput
          label="Origin"
          value={start}
          onValueChange={(value) => setStart(value ?? 0)}
        />
      </View>
      <Text>Move over the document to see its coordinates on both rulers.</Text>
      <View overflowX="auto" padding={false} depth={-1}>
        <View
          orientation="horizontal"
          gap="none"
          padding={false}
          width="auto"
          align="start"
        >
          <View width="auto" gap="none" padding={false}>
            <div
              aria-hidden="true"
              style={{ height: "var(--dn-size-current-height)" }}
            />
            <Ruler
              length={200}
              unitsPerPixel={unitsPerPixel}
              start={start}
              orientation="vertical"
              label="Vertical document ruler"
              unit="px"
              depth={-1}
              cursor={cursor?.y}
              onCursorChange={(y) =>
                setCursor(y === null ? null : { x: cursor?.x ?? start, y })
              }
            />
          </View>
          <View width="auto" gap="none" padding={false}>
            <Ruler
              length={360}
              unitsPerPixel={unitsPerPixel}
              start={start}
              label="Horizontal document ruler"
              unit="px"
              depth={-1}
              cursor={cursor?.x}
              onCursorChange={(x) =>
                setCursor(x === null ? null : { x, y: cursor?.y ?? start })
              }
            />
            <div
              aria-label="Document canvas"
              data-dn-depth={-1}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                setCursor({
                  x: start + (event.clientX - bounds.left) * unitsPerPixel,
                  y: start + (event.clientY - bounds.top) * unitsPerPixel,
                });
              }}
              onPointerLeave={() => setCursor(null)}
              style={{
                position: "relative",
                width: 360,
                height: 200,
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                data-dn-depth={0}
                style={{
                  position: "absolute",
                  left: 45,
                  top: 40,
                  width: 200,
                  height: 110,
                  border: "1px solid var(--dn-color-border-strong)",
                }}
              />
            </div>
          </View>
        </View>
      </View>
    </View>
  );
}
