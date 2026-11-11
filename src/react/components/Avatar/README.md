# Avatar

## Intended use

User or entity identity images.

## Implementation details

- Avatar uses shared Density sizes and inherits its size scope when omitted.
- Pass a Density color to draw a 2 px ring in its theme foreground around the image or fallback initials. At large sizes and above, a 1 px gap separates the ring from the avatar. The ring and gap fit inside the avatar’s size. The avatar and ringed image both use the shared full radius.
- Visual debug mode outlines the avatar and colors fallback initials, including when the avatar inherits its size.
