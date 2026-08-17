# Adding a Density component

Choose a documented Base UI primitive before composing a new one. Check the component documentation and its focused example, import the named component from `density-base-ui`, then adapt only the public props and CSS contract needed by the consumer.

Keep controlled behavior with the consuming application. Do not rely on scoped size or emphasis values crossing portals or shadow DOM boundaries. Route token, attribute, and styling questions to the `density-css` skill.
