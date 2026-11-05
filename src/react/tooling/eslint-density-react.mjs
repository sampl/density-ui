const cardComponents = new Set(["CheckboxCards", "RadioCards"]);
const interactiveComponents = new Set([
  "Accordion",
  "AlertDialog",
  "Button",
  "ChatInput",
  "Checkbox",
  "CheckboxGroup",
  "CheckboxCards",
  "Close",
  "Combobox",
  "Command",
  "ContextMenu",
  "Dialog",
  "Drawer",
  "Input",
  "MacTrafficLights",
  "MapCompass",
  "Navigation",
  "NumberInput",
  "Pagination",
  "Popover",
  "RadioCards",
  "RadioGroup",
  "Select",
  "Slider",
  "Switch",
  "Tabs",
  "Textarea",
  "Toggle",
  "ToggleGroup",
  "Tree",
]);
const interactiveTags = new Set([
  "button",
  "input",
  "select",
  "textarea",
  "summary",
]);
// cspell:ignore menuitemcheckbox menuitemradio spinbutton treegrid treeitem
const interactiveRoles = new Set([
  "button",
  "checkbox",
  "combobox",
  "grid",
  "gridcell",
  "link",
  "listbox",
  "menu",
  "menubar",
  "menuitem",
  "menuitemcheckbox",
  "menuitemradio",
  "option",
  "radio",
  "radiogroup",
  "scrollbar",
  "searchbox",
  "slider",
  "spinbutton",
  "switch",
  "tab",
  "tablist",
  "textbox",
  "tree",
  "treegrid",
  "treeitem",
]);
const interactionHandlers = new Set([
  "onClick",
  "onClickCapture",
  "onDoubleClick",
  "onDoubleClickCapture",
  "onKeyDown",
  "onKeyDownCapture",
  "onKeyUp",
  "onKeyUpCapture",
  "onKeyPress",
  "onKeyPressCapture",
]);

function unwrap(node) {
  while (
    node &&
    [
      "TSAsExpression",
      "TSSatisfiesExpression",
      "TSNonNullExpression",
      "ChainExpression",
    ].includes(node.type)
  ) {
    node = node.expression;
  }
  return node;
}

function findVariable(sourceCode, node, name) {
  for (let scope = sourceCode.getScope(node); scope; scope = scope.upper) {
    const variable = scope.set.get(name);
    if (variable) return variable;
  }
  return undefined;
}

function importedComponent(sourceCode, name) {
  const identifier = name.type === "JSXMemberExpression" ? name.object : name;
  if (identifier.type !== "JSXIdentifier") return undefined;
  const definition = findVariable(sourceCode, identifier, identifier.name)
    ?.defs[0];
  if (definition?.type !== "ImportBinding") return undefined;
  const source = definition.parent.source.value;
  if (source !== "density-ui/react" && !source.startsWith("."))
    return undefined;
  if (name.type === "JSXMemberExpression") {
    return definition.node.type === "ImportNamespaceSpecifier"
      ? name.property.name
      : undefined;
  }
  return definition.node.type === "ImportSpecifier"
    ? definition.node.imported.name
    : undefined;
}

function propertyName(node) {
  return node.computed ? node.key.value : (node.key.name ?? node.key.value);
}

function attributeValue(attribute) {
  if (!attribute.value) return true;
  const value = unwrap(
    attribute.value.type === "JSXExpressionContainer"
      ? attribute.value.expression
      : attribute.value,
  );
  return value?.type === "Literal" ? value.value : undefined;
}

const noInteractiveCardContent = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Keep CheckboxCards and RadioCards item content free of nested interactive controls.",
    },
    schema: [],
    messages: {
      interactive:
        "Card content must be noninteractive. Move this control outside the CheckboxCards or RadioCards item title, subtitle, or custom content.",
    },
  },
  create(context) {
    const sourceCode = context.sourceCode;
    const reported = new WeakSet();

    // Follow local constants without executing content or guessing what custom components render.
    function walk(expression, visit, seen = new Set()) {
      const node = unwrap(expression);
      if (!node || seen.has(node)) return;
      seen.add(node);
      visit(node);
      if (node.type === "Identifier") {
        const definition = findVariable(sourceCode, node, node.name)?.defs[0];
        if (
          definition?.type === "Variable" &&
          definition.parent.kind === "const"
        ) {
          walk(definition.node.init, visit, seen);
        }
        return;
      }
      for (const key of sourceCode.visitorKeys[node.type] ?? []) {
        if (
          (key === "key" && !node.computed) ||
          (key === "property" &&
            node.type === "MemberExpression" &&
            !node.computed) ||
          (key === "name" &&
            ["JSXOpeningElement", "JSXClosingElement", "JSXAttribute"].includes(
              node.type,
            ))
        )
          continue;
        const child = node[key];
        for (const value of Array.isArray(child) ? child : [child])
          walk(value, visit, seen);
      }
    }

    function isInteractive(element) {
      const component = importedComponent(sourceCode, element.name);
      if (interactiveComponents.has(component)) return true;
      const attributes = new Map(
        element.attributes
          .filter((attribute) => attribute.type === "JSXAttribute")
          .map((attribute) => [attribute.name.name, attribute]),
      );
      const value = (name) =>
        attributes.has(name) ? attributeValue(attributes.get(name)) : undefined;
      const tag =
        value("as") ??
        (element.name.type === "JSXIdentifier" ? element.name.name : undefined);
      if (
        interactiveTags.has(tag) &&
        !(tag === "input" && value("type") === "hidden")
      )
        return true;
      if (["a", "area"].includes(tag) && attributes.has("href")) return true;
      if (
        ["audio", "video"].includes(tag) &&
        attributes.has("controls") &&
        value("controls") !== false
      )
        return true;
      if (tag === "label" && attributes.has("htmlFor")) return true;
      if (
        attributes.has("tabIndex") ||
        (attributes.has("contentEditable") &&
          ![false, "false"].includes(value("contentEditable")))
      )
        return true;
      if (
        String(value("role"))
          .split(/\s+/)
          .some((role) => interactiveRoles.has(role))
      )
        return true;
      return [...interactionHandlers].some((handler) =>
        attributes.has(handler),
      );
    }

    function inspectContent(content) {
      walk(content, (node) => {
        if (
          node.type === "JSXOpeningElement" &&
          isInteractive(node) &&
          !reported.has(node)
        ) {
          reported.add(node);
          context.report({ node, messageId: "interactive" });
        }
      });
    }

    return {
      JSXOpeningElement(node) {
        if (!cardComponents.has(importedComponent(sourceCode, node.name)))
          return;
        const items = node.attributes.find(
          (attribute) =>
            attribute.type === "JSXAttribute" &&
            attribute.name.name === "items",
        );
        if (items?.value?.type !== "JSXExpressionContainer") return;
        walk(items.value.expression, (child) => {
          if (
            child.type === "Property" &&
            ["title", "subtitle", "content"].includes(propertyName(child))
          )
            inspectContent(child.value);
        });
      },
    };
  },
};

const uncontrolledPropNames = [
  "defaultValue",
  "defaultChecked",
  "defaultOpen",
  "defaultSelected",
  "defaultExpanded",
  "defaultPressed",
  "defaultInputValue",
  "defaultSelectedValue",
  "defaultSnapPoint",
  "defaultTriggerId",
];

const uncontrolledPropSelector = uncontrolledPropNames
  .map((propName) =>
    [
      `JSXAttribute[name.name="${propName}"]`,
      `Property[key.name="${propName}"]`,
      `TSPropertySignature[key.name="${propName}"]`,
    ].join(", "),
  )
  .join(", ");

const noUncontrolledComponentProps = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Require Density Base UI interactive component APIs to be controlled.",
    },
    schema: [],
  },
  create(context) {
    return {
      [uncontrolledPropSelector](node) {
        context.report({
          node,
          message:
            "density-react interactive APIs must be controlled. Do not add uncontrolled default* props.",
        });
      },
    };
  },
};

export default {
  rules: {
    "no-interactive-card-content": noInteractiveCardContent,
    "no-uncontrolled-component-props": noUncontrolledComponentProps,
  },
};
