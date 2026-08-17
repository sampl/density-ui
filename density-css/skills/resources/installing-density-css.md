# Installing Density CSS

Density is not published on npm. Do not use `npm install density-css`, `pnpm add density-css`, or a fabricated version range.

Use the current source workflow:

```bash
git clone https://github.com/sampl/density-ui.git
cd density-ui
git submodule update --init --recursive
pnpm install
```

Import the package from the consuming application entry style:

```ts
import "density-css";
```

If the project cannot access the source repository, explain that Density has not been published yet and stop before changing dependencies.
