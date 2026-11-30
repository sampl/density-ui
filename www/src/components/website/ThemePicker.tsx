import { getDensityThemePickerThemes } from "density-ui/theme";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import "./ThemePicker.css";

const pickerThemes = getDensityThemePickerThemes("");

interface Props {
  selectedThemeId: string;
  onPreview: (themeId: string) => void;
  onCommit: (themeId: string) => void;
}

export default function ThemePicker({
  selectedThemeId,
  onPreview,
  onCommit,
}: Props) {
  const [hoveredId, setHoveredId] = useState<string>();
  const optionsRef = useRef<HTMLDivElement>(null);
  const selectedOptionRef = useRef<HTMLButtonElement>(null);

  const currentId = hoveredId ?? selectedThemeId;
  const updatePreview = useEffectEvent(onPreview);

  useEffect(() => {
    updatePreview(currentId);
  }, [currentId]);

  useEffect(() => {
    const options = optionsRef.current;
    const selectedOption = selectedOptionRef.current;
    if (
      !options ||
      !selectedOption ||
      options.scrollWidth <= options.clientWidth
    )
      return;

    const start = options.getBoundingClientRect().left + options.clientLeft;
    const end = start + options.clientWidth;
    const selectedBounds = selectedOption.getBoundingClientRect();
    if (selectedBounds.left < start) {
      options.scrollLeft += selectedBounds.left - start;
    } else if (selectedBounds.right > end) {
      options.scrollLeft += selectedBounds.right - end;
    }
  }, [selectedThemeId]);

  return (
    <div
      className="theme-picker__options"
      ref={optionsRef}
      role="group"
      aria-label="Themes"
    >
      {(["light", "dark"] as const).map((colorMode) => (
        <div
          className="theme-picker__group"
          role="group"
          aria-label={colorMode === "light" ? "Light" : "Dark"}
          key={colorMode}
        >
          <span className="theme-picker__group-label">
            {colorMode === "light" ? "Light" : "Dark"}
          </span>
          {pickerThemes
            .filter((theme) => theme.colorMode === colorMode)
            .map(({ id, name }) => {
              const endHover = () => {
                setHoveredId((current) =>
                  current === id ? undefined : current,
                );
              };
              return (
                <button
                  aria-current={currentId === id || undefined}
                  className="theme-picker__option"
                  key={id}
                  ref={selectedThemeId === id ? selectedOptionRef : undefined}
                  type="button"
                  onClick={() => {
                    setHoveredId(undefined);
                    onCommit(id);
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch" && event.buttons === 0)
                      setHoveredId(id);
                  }}
                  onPointerLeave={endHover}
                  onPointerCancel={endHover}
                >
                  {name}
                </button>
              );
            })}
        </div>
      ))}
    </div>
  );
}
