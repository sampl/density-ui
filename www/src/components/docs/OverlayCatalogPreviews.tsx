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
import "./OverlayCatalogPreviews.css";

// Catalog cards are inert and rendered on the server. Keeping the surface in
// the card avoids the live overlays' portals, focus management, and backdrops.
function OverlaySurface({
  placement = "center",
  size = "sm",
  children,
  target,
}: {
  placement?: "center" | "drawer" | "popover" | "tooltip";
  size?: DensitySize;
  children: ReactNode;
  target?: string;
}) {
  return (
    <div className="catalog-overlay" data-placement={placement}>
      <div
        className="catalog-overlay-surface"
        data-dn-depth="1"
        data-dn-radius={placement === "tooltip" ? "full" : "sm"}
        data-dn-shadow="md"
        data-dn-size={size}
      >
        {children}
      </div>
      {target && (
        <Button emphasis="secondary" size="xs">
          {target}
        </Button>
      )}
    </div>
  );
}

export function AlertDialogCatalogPreview() {
  return (
    <OverlaySurface size="md">
      <Heading padding={false} title="Delete report?" />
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

export function DialogCatalogPreview() {
  return (
    <OverlaySurface>
      <Heading padding={false} title="Edit workspace" />
      <Skeleton className="catalog-overlay-skeleton" />
      <Skeleton className="catalog-overlay-skeleton" />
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

export function DropdownMenuCatalogPreview() {
  return (
    <OverlaySurface placement="popover" target="Actions">
      <List
        size="sm"
        items={[
          {
            id: "duplicate",
            label: "Duplicate",
            childrenStart: <FileText aria-hidden="true" size={14} />,
            childrenEnd: "⌘D",
          },
          { id: "share", label: "Share", childrenEnd: "›" },
          { id: "delete", label: "Delete", color: "destructive" },
        ]}
      />
    </OverlaySurface>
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
