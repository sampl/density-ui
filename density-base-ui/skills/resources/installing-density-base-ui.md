# Install Density

Use this playbook to set up Density Base UI in a React application.

1. Check requirements: React and ReactDOM must be version 18.2 or later, or version 19. Confirm the project can use the required `density-css` dependency.
2. Density is not published to npm. Do not invent a package version or run `npm install`, `pnpm add`, or equivalent package-registry commands. If source access is unavailable, explain that installation cannot continue until the user provides it.
3. With source access, clone `https://github.com/sampl/density-ui.git` with recursive submodules and run `pnpm install` from the checkout. Integrate `density-base-ui` and `density-css` using that source checkout.
4. Add the required Density base CSS and JavaScript integration. Start with a small named import such as `import { Button } from "density-base-ui"`.
5. Check the application’s global styles in the browser. Confirm that Density’s reset and foundation styles have not broken existing typography, layout, form controls, or third-party UI.
6. Suggest a tracer bullet: convert one small component, preferably a button, before expanding the migration.

Stop before changing dependencies if the source-checkout integration is unclear or would overwrite consumer changes.
