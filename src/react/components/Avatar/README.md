# Avatar

## Intended use

User or entity identity images.

## Implementation details

- Avatar uses shared Density sizes and inherits its size scope when omitted.
- Pass a Density status color (`destructive`, `warning`, or `success`) or a CSS color to draw a 2 px ring around the image or fallback initials. At large sizes and above, a 1 px gap separates the ring from the avatar. The ring and gap fit inside the avatar’s size.
- Visual debug mode outlines the avatar and colors fallback initials, including when the avatar inherits its size.
