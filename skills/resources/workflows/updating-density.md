# Updating Density

Use this playbook to update a Density archive in the consuming project.

## Workflow

### Get a new archive

Every change delivered to a consumer needs a new package version and archive filename. Never overwrite an archive under an existing version.

### Install the update

Copy the new verified `.tgz` to `vendor/` and run `pnpm add ./vendor/density-ui-VERSION.tgz`. Read the [migration guidance in the bundled README](../../../README.md#migrating-older-checkouts) for the newly installed version and apply the relevant changes.

(If you need to rollback, restore those three files together from Git and run `pnpm install --frozen-lockfile`.)

### Verify the update

Verify the relative dependency, typecheck, production build, interactions, and existing global styles. Commit the archive, manifest, and lockfile together. Remove unused old archives from the current tree; Git retains them.
