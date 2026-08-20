# Separator

## Intended use

Visual and semantic division between content.

## Implementation details

Separator wraps Base UI's semantic separator, defaults to horizontal, and accepts `orientation="horizontal"` or `orientation="vertical"`. Its shared `data-dn-presentation="separator"` styling renders identically on a generic element and a native `hr`, so consumers can choose either semantic element without changing the divider color.

