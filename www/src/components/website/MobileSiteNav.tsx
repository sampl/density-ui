import { Menu, X } from "lucide-react";
import { useId, useState } from "react";

import type { PrimaryNavItem } from "./navigationTypes";

type MobileSiteNavProps = {
  items: PrimaryNavItem[];
};

export default function MobileSiteNav({ items }: MobileSiteNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  return (
    <div className="mobile-site-nav">
      <button
        aria-controls={menuId}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        className="mobile-site-nav__trigger"
        type="button"
        onClick={() => setIsOpen((currentIsOpen) => !currentIsOpen)}
      >
        {isOpen ? (
          <X aria-hidden="true" size={18} />
        ) : (
          <Menu aria-hidden="true" size={18} />
        )}
      </button>
      {isOpen && (
        <nav
          className="mobile-site-nav__popover"
          id={menuId}
          aria-label="Primary"
        >
          {items.map((item) => (
            <a
              aria-current={item.current}
              className="mobile-site-nav__link"
              href={item.href}
              key={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.title}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
