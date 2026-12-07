# Avatar

## Intended use

User or entity identity images.

- Use a profile photo, company logo, or fallback initials as the identity image.
- Pass corner content through `childrenStart` for the upper left or `childrenEnd` for the lower right. Status dots and icons remain visible at the circular edge. Callers supply accessible descriptions for meaningful status content.

## Implementation details

- Avatar physical sizes match MeterRadial from 8px through 44px and inherit the surrounding size scope when omitted, with a 28px root default. The three tiny sizes are 8px, 12px, and 16px; initials, colored rings, and corner details shrink proportionally.
- Fallback initials and transparent image areas use the theme's item background, distinct from the surrounding page.
- Pass a Density color to draw a 2 px ring in its theme foreground around the image or fallback initials. At large sizes and above, a 1 px gap separates the ring from the avatar. The ring and gap fit inside the avatar’s size. The avatar, image, and fallback use the shared full radius.
- Visual debug mode outlines the avatar and colors fallback initials, including when the avatar inherits its size.
- The image and fallback clip to the circle independently of corner content. Corner content does not change the avatar's dimensions or ring spacing.
- Corner content has a round, 2 px surround that matches the inherited parent depth, or the base app background when no depth is set. The content keeps its corner position independently of the surround.
