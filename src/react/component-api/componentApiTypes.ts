export const COMPONENT_API_METADATA_VERSION = 2 as const;

export type ComponentApiDiagnosticCode =
  | "unresolved-props-alias"
  | "derived-default"
  | "controlled-state-exclusion"
  | "function-or-object-prop";

export interface ComponentApiDiagnostic {
  code: ComponentApiDiagnosticCode;
  component: string;
  message: string;
  prop?: string;
}

export interface ComponentApiProp {
  name: string;
  required: boolean;
  type: string;
  /** Literal values the compiler can prove from a union. */
  values?: string[];
  description?: string;
  defaultValue?: string;
  renderedAs?: { kind: "attribute" | "style"; name: string };
}

export type ComponentApiPassthroughSource = "base-ui" | "native" | "external";

/** A concise, deliberately non-enumerated external prop surface. */
export interface ComponentApiPassthrough {
  sources: ComponentApiPassthroughSource[];
  description?: string;
}

export interface ComponentApiRelatedComponent {
  component: string;
  description: string;
}

export interface ComponentApiComponent {
  name: string;
  props: ComponentApiProp[];
  passthrough?: ComponentApiPassthrough;
  relatedComponents?: ComponentApiRelatedComponent[];
}

export interface ComponentApiMetadata {
  version: typeof COMPONENT_API_METADATA_VERSION;
  components: ComponentApiComponent[];
  diagnostics: ComponentApiDiagnostic[];
}

export interface ComponentApiComponentAnnotations {
  relatedComponents?: ComponentApiRelatedComponent[];
  props?: Record<
    string,
    Pick<ComponentApiProp, "description" | "defaultValue" | "renderedAs">
  >;
  passthrough?: Pick<ComponentApiPassthrough, "description">;
  /** Editorial facts that must remain present when the public API changes. */
  requirements?: {
    props?: Record<
      string,
      Array<"description" | "defaultValue" | "renderedAs">
    >;
    passthrough?: Array<"description">;
  };
}

export type ComponentApiAnnotations = Record<
  string,
  ComponentApiComponentAnnotations
>;
