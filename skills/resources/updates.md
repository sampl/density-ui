# Update and roll back Density

Every change delivered to a consumer needs a new package version and archive filename. Never overwrite an archive under an existing version.

Copy the new verified `.tgz` to `vendor/`, run `pnpm add ./vendor/density-ui-VERSION.tgz`, and verify the relative dependency, typecheck, production build, interactions, and existing global styles. Commit the archive, manifest, and lockfile together. Remove unused old archives from the current tree; Git retains them.

For rollback, restore those three files together from Git and run `pnpm install --frozen-lockfile`. CI installs the committed archive with the frozen lockfile and needs no Density source checkout. Read the skill and metadata bundled with the installed version.
