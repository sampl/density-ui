import { Dialog } from "@base-ui/react/dialog";
import { CornerDownLeft, Search, X } from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { searchDocs, type DocsSearchEntry } from "@/utils/docsSearch";

import "./DocsSearchPalette.css";

type DocsSearchPaletteProps = {
  items: DocsSearchEntry[];
};

const MAX_VISIBLE_RESULTS = 8;

export default function DocsSearchPalette({ items }: DocsSearchPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeResultIndex, setActiveResultIndex] = useState(0);
  const [usesCommandKey, setUsesCommandKey] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchLabelId = useId();
  const searchResultsId = useId();
  const results = useMemo(
    () => searchDocs(items, query).slice(0, MAX_VISIBLE_RESULTS),
    [items, query],
  );

  useEffect(() => {
    setUsesCommandKey(
      /^(Mac|iPad|iPhone|iPod)/.test(window.navigator.platform),
    );

    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveResultIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveResultIndex((currentIndex) =>
      Math.min(currentIndex, Math.max(results.length - 1, 0)),
    );
  }, [results.length]);

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveResultIndex(
        (currentIndex) => (currentIndex + 1) % results.length,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveResultIndex(
        (currentIndex) => (currentIndex - 1 + results.length) % results.length,
      );
    }

    if (event.key === "Enter") {
      event.preventDefault();
      window.location.assign(results[activeResultIndex].href);
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger
        aria-keyshortcuts="Meta+K Control+K"
        aria-label="Search documentation"
        className="docs-search-palette__trigger"
      >
        <Search aria-hidden="true" size={17} />
        <span className="docs-search-palette__trigger-label">Search</span>
        <kbd aria-hidden="true">{usesCommandKey ? "⌘K" : "Ctrl+K"}</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Viewport className="docs-search-palette__viewport">
          <Dialog.Backdrop className="docs-search-palette__backdrop" />
          <Dialog.Popup
            aria-describedby={undefined}
            className="docs-search-palette__popup"
            data-dn-shadow="3xl"
          >
            <Dialog.Title
              className="docs-search-palette__title"
              id={searchLabelId}
            >
              Search documentation
            </Dialog.Title>
            <label className="docs-search-palette__input">
              <Search aria-hidden="true" size={18} />
              <input
                aria-controls={searchResultsId}
                aria-label="Search documentation"
                autoComplete="off"
                onChange={(event) => setQuery(event.currentTarget.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search documentation"
                ref={inputRef}
                inputMode="search"
                type="text"
                value={query}
              />
            </label>
            <div className="docs-search-palette__results" id={searchResultsId}>
              {results.length > 0 ? (
                results.map((item, index) => (
                  <a
                    className="docs-search-palette__result"
                    data-active={index === activeResultIndex || undefined}
                    href={item.href}
                    key={item.href}
                    onMouseMove={() => setActiveResultIndex(index)}
                  >
                    <span className="docs-search-palette__result-copy">
                      <strong>{item.title}</strong>
                      {(item.section || item.description) && (
                        <span className="docs-search-palette__result-details">
                          {item.section}
                          {item.section && item.description && " · "}
                          {item.description}
                        </span>
                      )}
                    </span>
                    <CornerDownLeft
                      aria-hidden="true"
                      className="docs-search-palette__result-enter"
                      size={15}
                    />
                  </a>
                ))
              ) : (
                <p className="docs-search-palette__empty">
                  No documentation found.
                </p>
              )}
            </div>
            <Dialog.Close
              aria-label="Close documentation search"
              className="docs-search-palette__close"
            >
              <X aria-hidden="true" size={17} />
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
