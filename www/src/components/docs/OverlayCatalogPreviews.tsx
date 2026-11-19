import type { DensitySize } from "density-ui/core";
import type { ReactNode } from "react";
import {
  Button,
  Close,
  FormActions,
  Heading,
  Input,
  List,
  Skeleton,
} from "density-ui/react";
import { FileText, Settings, Users } from "lucide-react";
import ToastCatalogExample from "../examples/components/toast/ToastCatalogExample";
import "./OverlayCatalogPreviews.css";

// Catalog cards are inert and rendered on the server. Keeping the surface in
// the card avoids the live overlays' portals, focus management, and backdrops.
function OverlaySurface({
  placement = "center",
  size = "sm",
  children,
  target,
}: {
  placement?: "center" | "drawer" | "menu-below" | "popover" | "tooltip";
  size?: DensitySize;
  children: ReactNode;
  target?: string;
}) {
  const targetButton = target && (
    <Button emphasis="secondary" size="xs">
      {target}
    </Button>
  );
  return (
    <div className="catalog-overlay" data-placement={placement}>
      {placement === "menu-below" && targetButton}
      <div
        className="catalog-overlay-surface"
        data-dn-depth="1"
        data-dn-radius={placement === "tooltip" ? "full" : "sm"}
        data-dn-shadow="md"
        data-dn-size={size}
      >
        {children}
      </div>
      {placement !== "menu-below" && targetButton}
    </div>
  );
}

function DialogSkeleton() {
  return (
    <>
      <Skeleton className="catalog-overlay-skeleton" />
      <Skeleton className="catalog-overlay-skeleton" />
    </>
  );
}

function AlertDialogPreview({
  showSkeleton = false,
}: {
  showSkeleton?: boolean;
}) {
  return (
    <OverlaySurface size="md">
      <Heading padding={false} title="Delete report?" />
      {showSkeleton && <DialogSkeleton />}
      <FormActions>
        <Button appearance="ghost" emphasis="primary">
          Cancel
        </Button>
        <Button color="destructive" emphasis="primary">
          Delete
        </Button>
      </FormActions>
    </OverlaySurface>
  );
}

export function AlertDialogCatalogPreview() {
  return <AlertDialogPreview />;
}

export function AlertDialogIndexCatalogPreview() {
  return <AlertDialogPreview showSkeleton />;
}

export function DialogCatalogPreview() {
  return (
    <OverlaySurface>
      <Heading padding={false} title="Edit workspace" />
      <DialogSkeleton />
      <FormActions>
        <Button appearance="ghost" emphasis="primary">
          Cancel
        </Button>
        <Button emphasis="primary">Save</Button>
      </FormActions>
    </OverlaySurface>
  );
}

export function DrawerCatalogPreview() {
  return (
    <OverlaySurface placement="drawer">
      <div className="catalog-overlay-drawer-handle" />
      <Heading
        padding={false}
        title="Filters"
        subtitle="Narrow down results."
        childrenEnd={<Close appearance="ghost" emphasis="primary" />}
      />
      <Skeleton className="catalog-overlay-skeleton" />
      <Skeleton className="catalog-overlay-skeleton" />
    </OverlaySurface>
  );
}

export function PopoverCatalogPreview() {
  return (
    <OverlaySurface placement="popover" target="Show metrics">
      <Heading
        padding={false}
        title="Sprint health"
        subtitle="Review time is down 18%."
      />
    </OverlaySurface>
  );
}

function DropdownMenuPreview({
  placement,
}: {
  placement: "menu-below" | "popover";
}) {
  return (
    <OverlaySurface placement={placement} target="Actions">
      <List
        size="sm"
        items={[
          {
            id: "duplicate",
            label: "Duplicate",
            childrenStart: <FileText aria-hidden="true" size={14} />,
            childrenEnd: "⌘D",
          },
          {
            id: "share",
            label: "Share",
            childrenEnd: placement === "popover" ? "›" : undefined,
          },
          { id: "delete", label: "Delete", color: "destructive" },
        ]}
      />
    </OverlaySurface>
  );
}

export function DropdownMenuCatalogPreview() {
  return <DropdownMenuPreview placement="popover" />;
}

export function DropdownMenuIndexCatalogPreview() {
  return <DropdownMenuPreview placement="menu-below" />;
}

export function ToastIndexCatalogPreview() {
  return (
    <div
      className="catalog-toast-preview"
      style={{ width: "min(14rem, 100%)" }}
    >
      <ToastCatalogExample />
    </div>
  );
}

export function PreviewCardCatalogPreview() {
  return (
    <OverlaySurface placement="popover" target="Preview Density">
      <Heading
        padding={false}
        title="Density"
        subtitle="A design system for data-dense interfaces."
      />
    </OverlaySurface>
  );
}

export function TooltipCatalogPreview() {
  return <OverlaySurface placement="tooltip">Copy link</OverlaySurface>;
}

export function CommandCatalogPreview() {
  return (
    <OverlaySurface>
      <Input aria-label="Search commands" placeholder="Search commands…" />
      <List
        size="xs"
        items={[
          {
            id: "projects",
            label: "Projects",
            childrenStart: <FileText aria-hidden="true" size={14} />,
          },
          {
            id: "team",
            label: "Team",
            childrenStart: <Users aria-hidden="true" size={14} />,
          },
          {
            id: "settings",
            label: "Settings",
            childrenStart: <Settings aria-hidden="true" size={14} />,
          },
        ]}
      />
    </OverlaySurface>
  );
}
