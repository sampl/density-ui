# Updating Density Base UI

Density Base UI has no published package update channel. Treat updates as source-checkout maintenance.

1. Inspect the checkout's working tree and preserve any consumer changes.
2. Confirm the requested revision or upstream branch with the user before changing Git state.
3. After the source revision is updated, initialize nested repositories when needed and run `pnpm install` to align workspace dependencies.
4. Verify React and ReactDOM remain 18.2+ or 19, and keep `density-css` available.

Do not replace this workflow with an npm or pnpm package-update command until Density has a published distribution contract.
