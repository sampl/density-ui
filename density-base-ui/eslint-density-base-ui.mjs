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
            "density-base-ui interactive APIs must be controlled. Do not add uncontrolled default* props.",
        });
      },
    };
  },
};

export default {
  rules: {
    "no-uncontrolled-component-props": noUncontrolledComponentProps,
  },
};
