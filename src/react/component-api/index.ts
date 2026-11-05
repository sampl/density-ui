import generatedComponentApiMetadata from "./generated/component-api.json";
import type {
  ComponentApiComponent as ApiComponent,
  ComponentApiMetadata as ApiMetadata,
} from "./componentApiTypes";

export const componentApiMetadata =
  generatedComponentApiMetadata as ApiMetadata;

export function getComponentApi(
  componentName: string,
): ApiComponent | undefined {
  return componentApiMetadata.components.find(
    (component) => component.name === componentName,
  );
}
export { componentApiAnnotations } from "./componentApiAnnotations";
export {
  COMPONENT_API_METADATA_VERSION,
  type ComponentApiComponent,
  type ComponentApiComponentAnnotations,
  type ComponentApiAnnotations,
  type ComponentApiDiagnostic,
  type ComponentApiDiagnosticCode,
  type ComponentApiMetadata,
  type ComponentApiPassthrough,
  type ComponentApiPassthroughSource,
  type ComponentApiProp,
  type ComponentApiRelatedComponent,
} from "./componentApiTypes";
