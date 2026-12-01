import { Dialog } from "@base-ui/react/dialog";
import { ChevronDown, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import "./DocsMobileNav.css";

type DocsMobileNavProps = {
  currentPageTitle: string;
  /** The docs sidebar, rendered by the page, shown in the side drawer. */
  children?: ReactNode;
};

/**
 * Mobile docs navigation: a trigger naming the current page opens a side drawer
 * with the same sidebar content as desktop. Search lives in the site header.
 */
export default function DocsMobileNav({
  currentPageTitle,
  children,
}: DocsMobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger className="docs-mobile-nav__trigger">
        <span>{currentPageTitle}</span>
        <ChevronDown aria-hidden="true" size={16} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="docs-mobile-nav__backdrop" />
        <Dialog.Popup className="docs-mobile-nav__drawer">
          <div className="docs-mobile-nav__header">
            <Dialog.Title className="docs-mobile-nav__title">Docs</Dialog.Title>
            <Dialog.Close
              aria-label="Close documentation navigation"
              className="docs-mobile-nav__close"
            >
              <X aria-hidden="true" size={18} />
            </Dialog.Close>
          </div>
          <nav
            aria-label="Docs"
            className="docs-mobile-nav__sidebar"
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setIsOpen(false);
            }}
          >
            {children}
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
