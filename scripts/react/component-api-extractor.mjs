import path from "node:path";
import ts from "typescript";

const COMPONENT_API_METADATA_VERSION = 2;

function addDiagnostic(diagnostics, diagnostic) {
  if (
    !diagnostics.some(
      (candidate) =>
        candidate.code === diagnostic.code &&
        candidate.component === diagnostic.component &&
        candidate.prop === diagnostic.prop &&
        candidate.message === diagnostic.message,
    )
  )
    diagnostics.push(diagnostic);
}

function getDocumentation(symbol, checker) {
  const documentation = ts
    .displayPartsToString(symbol.getDocumentationComment(checker))
    .trim();
  return documentation || undefined;
}

function printDefault(initializer, sourceFile) {
  return initializer.getText(sourceFile).replace(/\s+/g, " ").trim();
}

function findComponentDefaults(componentSymbol) {
  const defaults = new Map();
  const declaration = componentSymbol.valueDeclaration;
  if (!declaration) return defaults;
  const addDefaults = (bindingPattern, sourceFile) => {
    for (const element of bindingPattern.elements) {
      if (element.initializer && ts.isIdentifier(element.name)) {
        defaults.set(
          element.name.text,
          printDefault(element.initializer, sourceFile),
        );
      }
    }
  };
  const visitFunction = (functionLike) => {
    const parameter = functionLike.parameters[0];
    if (!parameter) return false;
    if (ts.isObjectBindingPattern(parameter.name)) {
      addDefaults(parameter.name, functionLike.getSourceFile());
      return defaults.size > 0;
    }
    if (!ts.isIdentifier(parameter.name) || !functionLike.body) return false;
    const propsName = parameter.name.text;
    let found = false;
    const visit = (node) => {
      if (
        ts.isVariableDeclaration(node) &&
        ts.isObjectBindingPattern(node.name) &&
        node.initializer &&
        ts.isIdentifier(node.initializer) &&
        node.initializer.text === propsName
      ) {
        addDefaults(node.name, node.getSourceFile());
        found = defaults.size > 0;
        return;
      }
      ts.forEachChild(node, visit);
    };
    ts.forEachChild(functionLike.body, visit);
    return found;
  };
  if (ts.isFunctionLike(declaration)) {
    visitFunction(declaration);
    return defaults;
  }
  if (!ts.isVariableDeclaration(declaration) || !declaration.initializer)
    return defaults;
  const visit = (node) => {
    if (ts.isFunctionLike(node) && visitFunction(node)) return;
    ts.forEachChild(node, visit);
  };
  visit(declaration.initializer);
  return defaults;
}

function getLiteralValues(type) {
  if (!type.isUnion()) return undefined;
  const values = type.types.flatMap((member) => {
    if (member.flags & ts.TypeFlags.StringLiteral) return [member.value];
    if (member.flags & ts.TypeFlags.NumberLiteral)
      return [String(member.value)];
    if (member.flags & ts.TypeFlags.BooleanLiteral)
      return [member.intrinsicName];
    return [];
  });
  return values.length === type.types.length ? [...new Set(values)] : undefined;
}

function reportTypeUncertainty(
  type,
  componentName,
  propName,
  checker,
  diagnostics,
) {
  const typeText = checker.typeToString(type);
  if (
    type.getCallSignatures().length ||
    type.getConstructSignatures().length ||
    typeText.includes("=>") ||
    typeText.includes("{") ||
    typeText.includes("[")
  ) {
    addDiagnostic(diagnostics, {
      code: "function-or-object-prop",
      component: componentName,
      prop: propName,
      message:
        "The prop has a function or structured value; its runtime behavior needs editorial documentation.",
    });
  }
}

/**
 * TypeScript prints absolute import paths when a type is reachable through a
 * re-export. Metadata is a checked-in, consumer-facing artifact, so normalize
 * those implementation paths before writing it.
 */
function normalizeTypeText(typeText, packageDirectory) {
  const normalizedPackageDirectory = packageDirectory.replaceAll("\\", "/");
  return typeText.replace(/import\("([^"\\]+)"\)/g, (_, importedPath) => {
    const normalizedPath = importedPath.replaceAll("\\", "/");
    const nodeModulesIndex = normalizedPath.lastIndexOf("/node_modules/");
    if (nodeModulesIndex >= 0)
      return `import("${normalizedPath.slice(nodeModulesIndex + "/node_modules/".length)}")`;
    if (normalizedPath.startsWith(`${normalizedPackageDirectory}/`))
      return `import("density-ui/react")`;
    return `import("${normalizedPath}")`;
  });
}

function isPackageSourceFile(sourceFile, packageDirectory) {
  return (
    sourceFile &&
    path.resolve(sourceFile.fileName).startsWith(packageDirectory) &&
    !sourceFile.fileName.includes("/node_modules/")
  );
}

function passthroughSourceFor(sourceFile) {
  const fileName = sourceFile?.fileName ?? "";
  if (fileName.includes("/node_modules/@base-ui/")) return "base-ui";
  if (fileName.includes("/node_modules/@types/react/")) return "native";
  return "external";
}

function getTypeReferenceSymbol(typeNode, checker) {
  if (!ts.isTypeReferenceNode(typeNode)) return undefined;
  const symbol = checker.getSymbolAtLocation(typeNode.typeName);
  return symbol?.flags & ts.SymbolFlags.Alias
    ? checker.getAliasedSymbol(symbol)
    : symbol;
}

function declarationKey(declaration) {
  return `${declaration.getSourceFile().fileName}:${declaration.pos}`;
}

function propertyNames(typeNode) {
  if (!typeNode) return new Set();
  if (ts.isLiteralTypeNode(typeNode) && ts.isStringLiteral(typeNode.literal))
    return new Set([typeNode.literal.text]);
  if (ts.isUnionTypeNode(typeNode))
    return new Set(
      typeNode.types.flatMap((member) => [...propertyNames(member)]),
    );
  return new Set();
}

/** Resolves package aliases but summarizes external Base UI and DOM props. */
function collectPublicMembers({
  typeNode,
  checker,
  packageDirectory,
  optional = false,
  excluded = new Set(),
  seen = new Set(),
  members,
  passthroughSources,
}) {
  if (ts.isParenthesizedTypeNode(typeNode)) {
    collectPublicMembers({
      typeNode: typeNode.type,
      checker,
      packageDirectory,
      optional,
      excluded,
      seen,
      members,
      passthroughSources,
    });
    return;
  }
  if (ts.isTypeLiteralNode(typeNode) || ts.isInterfaceDeclaration(typeNode)) {
    for (const member of typeNode.members) {
      if (
        !ts.isPropertySignature(member) ||
        !member.name ||
        !ts.isIdentifier(member.name) ||
        excluded.has(member.name.text)
      )
        continue;
      const existing = members.get(member.name.text);
      if (!existing)
        members.set(member.name.text, {
          optional: optional || Boolean(member.questionToken),
        });
    }
    return;
  }
  if (ts.isIntersectionTypeNode(typeNode) || ts.isUnionTypeNode(typeNode)) {
    for (const member of typeNode.types)
      collectPublicMembers({
        typeNode: member,
        checker,
        packageDirectory,
        optional,
        excluded,
        seen,
        members,
        passthroughSources,
      });
    return;
  }
  if (!ts.isTypeReferenceNode(typeNode)) return;

  const referenceName = ts.isIdentifier(typeNode.typeName)
    ? typeNode.typeName.text
    : typeNode.typeName.getText();
  const typeArguments = typeNode.typeArguments ?? [];
  if (
    (referenceName === "Omit" || referenceName === "Pick") &&
    typeArguments[0]
  ) {
    const names = propertyNames(typeArguments[1]);
    const nestedMembers = new Map();
    collectPublicMembers({
      typeNode: typeArguments[0],
      checker,
      packageDirectory,
      optional,
      excluded:
        referenceName === "Omit" ? new Set([...excluded, ...names]) : excluded,
      seen,
      members: nestedMembers,
      passthroughSources,
    });
    for (const [name, member] of nestedMembers)
      if (referenceName === "Omit" || names.has(name))
        members.set(name, member);
    return;
  }
  if (referenceName === "Partial" && typeArguments[0]) {
    collectPublicMembers({
      typeNode: typeArguments[0],
      checker,
      packageDirectory,
      optional: true,
      excluded,
      seen,
      members,
      passthroughSources,
    });
    return;
  }

  const symbol = getTypeReferenceSymbol(typeNode, checker);
  const declaration = symbol?.declarations?.find(
    (candidate) =>
      ts.isTypeAliasDeclaration(candidate) ||
      ts.isInterfaceDeclaration(candidate),
  );
  if (
    !declaration ||
    !isPackageSourceFile(declaration.getSourceFile(), packageDirectory)
  ) {
    passthroughSources.add(passthroughSourceFor(declaration?.getSourceFile()));
    return;
  }
  const key = declarationKey(declaration);
  if (seen.has(key)) return;
  seen.add(key);
  collectPublicMembers({
    typeNode: ts.isTypeAliasDeclaration(declaration)
      ? declaration.type
      : declaration,
    checker,
    packageDirectory,
    optional,
    excluded,
    seen,
    members,
    passthroughSources,
  });
}

function mergeAnnotation(prop, annotation) {
  if (!annotation) return prop;
  return {
    ...prop,
    ...(annotation.description ? { description: annotation.description } : {}),
    ...(annotation.defaultValue
      ? { defaultValue: annotation.defaultValue }
      : {}),
    ...(annotation.renderedAs ? { renderedAs: annotation.renderedAs } : {}),
  };
}

function validateRelatedComponents(
  componentName,
  relationships,
  componentNames,
) {
  const field = `Component API annotations for ${componentName}.relatedComponents`;
  if (!Array.isArray(relationships)) return [`${field} must be an array.`];

  const errors = [];
  const targets = new Set();
  for (const [index, relationship] of relationships.entries()) {
    const entry = `${field}[${index}]`;
    if (
      !relationship ||
      typeof relationship !== "object" ||
      Array.isArray(relationship)
    ) {
      errors.push(`${entry} must be an object.`);
      continue;
    }
    for (const key of Object.keys(relationship)) {
      if (!["component", "description"].includes(key)) {
        errors.push(`${entry} uses unknown field ${key}.`);
      }
    }
    if (
      typeof relationship.description !== "string" ||
      !relationship.description.trim()
    ) {
      errors.push(`${entry}.description must be a non-empty string.`);
    }
    const target = relationship.component;
    if (typeof target !== "string" || !target.trim()) {
      errors.push(`${entry}.component must be a non-empty string.`);
      continue;
    }
    if (!componentNames.has(target))
      errors.push(`${entry} references unknown component ${target}.`);
    if (target === componentName)
      errors.push(`${entry} cannot reference its own component.`);
    if (targets.has(target))
      errors.push(`${entry} duplicates related component ${target}.`);
    targets.add(target);
  }
  return errors;
}

/** Rejects annotation keys that would otherwise silently drift from public APIs. */
export function validateComponentApiAnnotations(metadata, annotations) {
  const errors = [];
  const componentNames = new Set(
    metadata.components.map((component) => component.name),
  );
  if (
    !annotations ||
    typeof annotations !== "object" ||
    Array.isArray(annotations)
  )
    return [
      "Component API annotations must be an object keyed by component name.",
    ];
  for (const [componentName, componentAnnotation] of Object.entries(
    annotations,
  )) {
    const component = metadata.components.find(
      (candidate) => candidate.name === componentName,
    );
    if (!component) {
      errors.push(
        `Component API annotations reference unknown component ${componentName}.`,
      );
      continue;
    }
    if (!componentAnnotation || typeof componentAnnotation !== "object") {
      errors.push(
        `Component API annotations for ${componentName} must be an object.`,
      );
      continue;
    }
    for (const key of Object.keys(componentAnnotation))
      if (
        !new Set([
          "props",
          "passthrough",
          "requirements",
          "relatedComponents",
        ]).has(key)
      )
        errors.push(
          `Component API annotations for ${componentName} use unknown field ${key}.`,
        );
    if (componentAnnotation.relatedComponents !== undefined) {
      errors.push(
        ...validateRelatedComponents(
          componentName,
          componentAnnotation.relatedComponents,
          componentNames,
        ),
      );
    }
    if (
      componentAnnotation.props !== undefined &&
      (!componentAnnotation.props ||
        typeof componentAnnotation.props !== "object" ||
        Array.isArray(componentAnnotation.props))
    )
      errors.push(
        `Component API annotations for ${componentName}.props must be an object.`,
      );
    if (
      componentAnnotation.passthrough !== undefined &&
      (!componentAnnotation.passthrough ||
        typeof componentAnnotation.passthrough !== "object" ||
        Array.isArray(componentAnnotation.passthrough))
    )
      errors.push(
        `Component API annotations for ${componentName}.passthrough must be an object.`,
      );
    for (const key of Object.keys(componentAnnotation.passthrough ?? {}))
      if (key !== "description")
        errors.push(
          `Component API passthrough annotation ${componentName} uses unknown field ${key}.`,
        );
    if (
      componentAnnotation.passthrough?.description !== undefined &&
      typeof componentAnnotation.passthrough.description !== "string"
    )
      errors.push(
        `Component API passthrough annotation ${componentName}.description must be a string.`,
      );
    for (const [propName, annotation] of Object.entries(
      componentAnnotation.props ?? {},
    )) {
      if (!component.props.some((prop) => prop.name === propName)) {
        errors.push(
          `Component API annotations reference ${componentName}.${propName}, which is not a generated public prop.`,
        );
      }
      if (
        !annotation ||
        typeof annotation !== "object" ||
        (!annotation.description &&
          !annotation.defaultValue &&
          !annotation.renderedAs)
      ) {
        errors.push(
          `Component API annotation ${componentName}.${propName} must document a description, default, or rendered behavior.`,
        );
      }
      for (const key of Object.keys(annotation ?? {}))
        if (!new Set(["description", "defaultValue", "renderedAs"]).has(key))
          errors.push(
            `Component API annotation ${componentName}.${propName} uses unknown field ${key}.`,
          );
      if (
        annotation?.description !== undefined &&
        typeof annotation.description !== "string"
      )
        errors.push(
          `Component API annotation ${componentName}.${propName}.description must be a string.`,
        );
      if (
        annotation?.defaultValue !== undefined &&
        typeof annotation.defaultValue !== "string"
      )
        errors.push(
          `Component API annotation ${componentName}.${propName}.defaultValue must be a string.`,
        );
      if (
        annotation?.renderedAs !== undefined &&
        (!annotation.renderedAs ||
          !["attribute", "style"].includes(annotation.renderedAs.kind) ||
          typeof annotation.renderedAs.name !== "string" ||
          !annotation.renderedAs.name.trim())
      )
        errors.push(
          `Component API annotation ${componentName}.${propName}.renderedAs must have an attribute or style kind and a non-empty name.`,
        );
    }
    if (componentAnnotation.passthrough && !component.passthrough) {
      errors.push(
        `Component API annotations describe passthrough props for ${componentName}, but the public type has no external passthrough.`,
      );
    }
    const requirements = componentAnnotation.requirements;
    if (
      requirements !== undefined &&
      (!requirements ||
        typeof requirements !== "object" ||
        Array.isArray(requirements))
    ) {
      errors.push(
        `Component API annotation requirements for ${componentName} must be an object.`,
      );
      continue;
    }
    if (
      requirements?.props !== undefined &&
      (!requirements.props ||
        typeof requirements.props !== "object" ||
        Array.isArray(requirements.props))
    )
      errors.push(
        `Component API annotation requirements for ${componentName}.props must be an object.`,
      );
    for (const key of Object.keys(requirements ?? {}))
      if (!new Set(["props", "passthrough"]).has(key))
        errors.push(
          `Component API annotation requirements for ${componentName} use unknown field ${key}.`,
        );
    for (const [propName, requiredFields] of Object.entries(
      requirements?.props ?? {},
    )) {
      if (!component.props.some((prop) => prop.name === propName)) {
        errors.push(
          `Component API annotation requirements reference ${componentName}.${propName}, which is not a generated public prop.`,
        );
        continue;
      }
      if (!Array.isArray(requiredFields) || requiredFields.length === 0) {
        errors.push(
          `Component API annotation requirements for ${componentName}.${propName} must name at least one field.`,
        );
        continue;
      }
      const annotation = componentAnnotation.props?.[propName];
      for (const field of requiredFields) {
        if (!["description", "defaultValue", "renderedAs"].includes(field)) {
          errors.push(
            `Component API annotation requirements for ${componentName}.${propName} use unknown field ${field}.`,
          );
          continue;
        }
        if (!annotation?.[field])
          errors.push(
            `Component API annotation ${componentName}.${propName} is missing required ${field}.`,
          );
      }
    }
    if (requirements?.passthrough) {
      if (!component.passthrough)
        errors.push(
          `Component API annotation requirements describe passthrough props for ${componentName}, but the public type has no external passthrough.`,
        );
      if (!Array.isArray(requirements.passthrough))
        errors.push(
          `Component API annotation requirements for ${componentName}.passthrough must be an array.`,
        );
      else
        for (const field of requirements.passthrough) {
          if (field !== "description")
            errors.push(
              `Component API annotation requirements for ${componentName}.passthrough use unknown field ${field}.`,
            );
          else if (!componentAnnotation.passthrough?.description)
            errors.push(
              `Component API passthrough annotation ${componentName} is missing required description.`,
            );
        }
    }
  }
  return errors;
}

/** Extracts public `*Props` exports from a package entry point using the TS Compiler API. */
export function extractComponentApi({
  entryFile,
  compilerOptions = {},
  annotations = {},
  packageDirectory = path.dirname(path.resolve(entryFile)),
}) {
  const normalizedEntryFile = path.resolve(entryFile);
  const normalizedPackageDirectory = path.resolve(packageDirectory);
  const program = ts.createProgram({
    rootNames: [normalizedEntryFile],
    options: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      jsx: ts.JsxEmit.ReactJSX,
      skipLibCheck: true,
      ...compilerOptions,
    },
  });
  const checker = program.getTypeChecker();
  const entrySourceFile = program.getSourceFile(normalizedEntryFile);
  if (!entrySourceFile)
    throw new Error(`Could not read component API entry point: ${entryFile}`);
  const entrySymbol = checker.getSymbolAtLocation(entrySourceFile);
  if (!entrySymbol)
    throw new Error(
      `Could not resolve component API entry point: ${entryFile}`,
    );

  const diagnostics = [];
  const components = [];
  const exportedSymbols = checker.getExportsOfModule(entrySymbol);
  for (const exportedSymbol of exportedSymbols) {
    if (!exportedSymbol.name.endsWith("Props")) continue;
    const componentName = exportedSymbol.name.slice(0, -"Props".length);
    const componentExport = exportedSymbols.find(
      (symbol) => symbol.name === componentName,
    );
    if (!componentName || !componentExport) continue;
    const resolvedPropsSymbol =
      exportedSymbol.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(exportedSymbol)
        : exportedSymbol;
    const propsDeclaration = resolvedPropsSymbol.declarations?.find(
      ts.isTypeAliasDeclaration,
    );
    if (!propsDeclaration) {
      addDiagnostic(diagnostics, {
        code: "unresolved-props-alias",
        component: componentName,
        message:
          "The public props export is not a type alias the extractor can inspect.",
      });
      continue;
    }
    const members = new Map();
    const passthroughSources = new Set();
    collectPublicMembers({
      typeNode: propsDeclaration.type,
      checker,
      packageDirectory: normalizedPackageDirectory,
      members,
      passthroughSources,
    });
    const propsType = checker.getTypeAtLocation(propsDeclaration);
    const componentSymbol =
      componentExport.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(componentExport)
        : componentExport;
    const defaults = findComponentDefaults(componentSymbol);
    const componentAnnotations = annotations[componentName] ?? {};
    const props = [];
    for (const [propName, member] of members) {
      if (
        /^default(?:Value|Checked|Open|Selected|Expanded|Pressed|InputValue|SelectedValue|SnapPoint|TriggerId)$/.test(
          propName,
        )
      ) {
        addDiagnostic(diagnostics, {
          code: "controlled-state-exclusion",
          component: componentName,
          prop: propName,
          message:
            "Uncontrolled state props are excluded from the public Density API contract.",
        });
        continue;
      }
      const propertySymbol = checker.getPropertyOfType(propsType, propName);
      if (!propertySymbol) continue;
      const type = checker.getTypeOfSymbolAtLocation(
        propertySymbol,
        propsDeclaration,
      );
      const defaultValue = defaults.get(propName);
      if (defaultValue?.includes("props.") || defaultValue?.includes("=>"))
        addDiagnostic(diagnostics, {
          code: "derived-default",
          component: componentName,
          prop: propName,
          message:
            "The default is derived at runtime and is recorded without interpretation.",
        });
      reportTypeUncertainty(
        type,
        componentName,
        propName,
        checker,
        diagnostics,
      );
      const prop = {
        name: propName,
        required:
          !member.optional && !(propertySymbol.flags & ts.SymbolFlags.Optional),
        type: normalizeTypeText(
          checker.typeToString(
            type,
            propsDeclaration,
            ts.TypeFormatFlags.NoTruncation,
          ),
          normalizedPackageDirectory,
        ),
        ...(getLiteralValues(type) ? { values: getLiteralValues(type) } : {}),
        ...(getDocumentation(propertySymbol, checker)
          ? { description: getDocumentation(propertySymbol, checker) }
          : {}),
        ...(defaultValue ? { defaultValue } : {}),
      };
      props.push(mergeAnnotation(prop, componentAnnotations.props?.[propName]));
    }
    const passthrough =
      passthroughSources.size > 0
        ? {
            sources: [...passthroughSources].sort(),
            ...(componentAnnotations.passthrough?.description
              ? { description: componentAnnotations.passthrough.description }
              : {}),
          }
        : undefined;
    components.push({
      name: componentName,
      props: props.sort((left, right) => left.name.localeCompare(right.name)),
      ...(passthrough ? { passthrough } : {}),
      ...(componentAnnotations.relatedComponents !== undefined
        ? { relatedComponents: componentAnnotations.relatedComponents }
        : {}),
    });
  }
  return {
    version: COMPONENT_API_METADATA_VERSION,
    components: components.sort((left, right) =>
      left.name.localeCompare(right.name),
    ),
    diagnostics,
  };
}
