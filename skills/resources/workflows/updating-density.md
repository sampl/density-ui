# Updating Density

Use this playbook to update a Density archive in the consuming project.

## Download archive

Download and verify the latest archive by following [Installing Density](installing-density.md#get-the-archive).

Every change delivered to a consumer needs a new package version and archive filename. Never overwrite an archive under an existing version.

## Install

- Copy the new verified `.tgz` to `vendor/` and run `pnpm add ./vendor/density-ui-VERSION.tgz`. - Read the [migration guidance in the bundled README](../../../README.md#migrating-older-checkouts) for the newly installed version and apply the relevant changes.

(If you need to rollback, restore those three files together from Git and run `pnpm install --frozen-lockfile`.)

## Configure Density code checks

Follow [Installing Density's code check instructions](installing-density.md#configure-density-code-checks) to verify existing checks and ask the user whether to add any missing checks.

## Verify

- Verify the relative dependency, typecheck, production build, interactions, and existing global styles.
- Follow [Installing Density's visual debug mode instructions](installing-density.md#check-visual-debug-mode).
- Remove unused old archives from the current tree; Git retains them.
- Stage the removals, plus the archive, manifest, and lockfile together for the user to commit.
