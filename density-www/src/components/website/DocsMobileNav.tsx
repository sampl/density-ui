import { ChevronDown, Search, X } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { ComingSoonPill } from "./ComingSoonPill";

import type { WebsiteNavItem } from "./navigationTypes";

type DocsMobileNavProps = {
  currentPageTitle: string;
  items: WebsiteNavItem[];
};

export default function DocsMobileNav({
  currentPageTitle,
  items,
}: DocsMobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const drawerId = useId();
  const inputId = useId();

  const filteredItems = useMemo(() => {
    const normalizedFilter = filterText.trim().toLowerCase();

    if (normalizedFilter.length === 0) {
      return items;
    }

    return items.filter((item) => {
      const searchableText =
        `${item.title} ${item.section ?? ""}`.toLowerCase();
      return searchableText.includes(normalizedFilter);
    });
  }, [filterText, items]);

  return (
    <div className="docs-mobile-nav">
      <button
        aria-controls={drawerId}
        aria-expanded={isOpen}
        className="docs-mobile-nav__trigger"
        type="button"
        onClick={() => setIsOpen(true)}
      >
        <span>{currentPageTitle}</span>
        <ChevronDown aria-hidden="true" size={16} />
      </button>

      {isOpen && (
        <div className="docs-mobile-nav__overlay" role="presentation">
          <button
            aria-label="Close documentation navigation"
            className="docs-mobile-nav__scrim"
            type="button"
            onClick={() => setIsOpen(false)}
          />
          <section
            aria-label="Documentation navigation"
            className="docs-mobile-nav__drawer"
            id={drawerId}
            role="dialog"
          >
            <div className="docs-mobile-nav__header">
              <label className="docs-mobile-nav__filter" htmlFor={inputId}>
                <Search aria-hidden="true" size={16} />
                <input
                  id={inputId}
                  placeholder="Filter docs"
                  type="search"
                  value={filterText}
                  onChange={(event) => setFilterText(event.currentTarget.value)}
                />
              </label>
              <button
                aria-label="Close documentation navigation"
                className="docs-mobile-nav__close"
                type="button"
                onClick={() => setIsOpen(false)}
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>

            <nav className="docs-mobile-nav__links" aria-label="Documentation">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <a
                    aria-current={item.isCurrent ? "page" : undefined}
                    className="docs-mobile-nav__link"
                    href={item.href}
                    key={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="docs-mobile-nav__title">
                      {item.title}
                      {item.isComingSoon && <ComingSoonPill />}
                      {item.badge && <ComingSoonPill label={item.badge} />}
                    </span>
                    {item.section && <small>{item.section}</small>}
                  </a>
                ))
              ) : (
                <p className="docs-mobile-nav__empty">No docs found.</p>
              )}
            </nav>
          </section>
        </div>
      )}
    </div>
  );
}
