# Installing Density Base UI

Density is not published on npm. Do not use `npm install density-base-ui`, `pnpm add density-base-ui`, or a fabricated version range.

Use the current source workflow:

```bash
git clone https://github.com/sampl/density-ui.git
cd density-ui
git submodule update --init --recursive
pnpm install
```

Require React and ReactDOM 18.2+ or 19. Import components by name:

```tsx
import { Button } from "density-base-ui";
```

`density-base-ui` depends on `density-css`. Use the `density-css` skill for the CSS foundation or style-contract changes. If the project cannot access the source repository, explain that Density has not been published yet and stop before changing dependencies.
