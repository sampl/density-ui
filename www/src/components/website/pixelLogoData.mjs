/** @typedef {{ column: number, row: number, animationOrder: number }} PixelLogoTile */

export const PIXEL_GLYPHS = {
  D: [
    "1111111100",
    "1111111110",
    "1110000111",
    "1110000111",
    "1110000111",
    "1110000111",
    "1110000111",
    "1110000111",
    "1111111110",
    "1111111100",
  ],
  E: [
    "1111111111",
    "1111111111",
    "1110000000",
    "1110000000",
    "1111111100",
    "1111111100",
    "1110000000",
    "1110000000",
    "1111111111",
    "1111111111",
  ],
  I: [
    "1111111111",
    "1111111111",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "1111111111",
    "1111111111",
  ],
  N: [
    "1110000111",
    "1111000111",
    "1111100111",
    "1111110111",
    "1110111111",
    "1110011111",
    "1110001111",
    "1110001111",
    "1110000111",
    "1110000111",
  ],
  S: [
    "0111111111",
    "1111111111",
    "1110000000",
    "1110000000",
    "0111111100",
    "0011111110",
    "0000000111",
    "0000000111",
    "1111111111",
    "1111111110",
  ],
  T: [
    "1111111111",
    "1111111111",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
  ],
  Y: [
    "1110000111",
    "1110000111",
    "0111001110",
    "0011111100",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
    "0001111000",
  ],
};

export const PIXEL_LOGO_WORD = "DENSITY";
export const PIXEL_GLYPH_HEIGHT = 10;
export const PIXEL_GLYPH_WIDTH = 10;
export const PIXEL_GLYPH_GAP = 1;

const getShuffledTileIndexes = (tileCount) => {
  const indexes = Array.from({ length: tileCount }, (_, index) => index);
  let seed = 0x44534e53;

  for (
    let currentIndex = indexes.length - 1;
    currentIndex > 0;
    currentIndex -= 1
  ) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const swapIndex = seed % (currentIndex + 1);
    [indexes[currentIndex], indexes[swapIndex]] = [
      indexes[swapIndex],
      indexes[currentIndex],
    ];
  }

  return indexes;
};

/** @returns {PixelLogoTile[]} */
export const createPixelLogoTiles = (word = PIXEL_LOGO_WORD) => {
  const tiles = [];

  for (const [letterIndex, letter] of Array.from(word).entries()) {
    const glyph = PIXEL_GLYPHS[letter];

    if (!glyph) {
      throw new Error(`Pixel logo does not support the letter: ${letter}`);
    }

    for (const [row, glyphRow] of glyph.entries()) {
      for (const [column, pixel] of Array.from(glyphRow).entries()) {
        if (pixel === "1") {
          tiles.push({
            column:
              letterIndex * (PIXEL_GLYPH_WIDTH + PIXEL_GLYPH_GAP) + column,
            row,
            animationOrder: 0,
          });
        }
      }
    }
  }

  const shuffledTileIndexes = getShuffledTileIndexes(tiles.length);

  for (const [animationOrder, tileIndex] of shuffledTileIndexes.entries()) {
    tiles[tileIndex].animationOrder = animationOrder;
  }

  return tiles;
};

export const PIXEL_LOGO_TILES = createPixelLogoTiles();
export const PIXEL_LOGO_WIDTH =
  PIXEL_LOGO_WORD.length * PIXEL_GLYPH_WIDTH +
  (PIXEL_LOGO_WORD.length - 1) * PIXEL_GLYPH_GAP;

export const shouldAnimatePixelLogo = ({ hasInteracted }) => hasInteracted;

export const shouldPlayInitialPixelLogoAnimation = ({
  animateOnLoad,
  hasAnimatedThisSession,
  prefersReducedMotion,
}) => animateOnLoad && !hasAnimatedThisSession && !prefersReducedMotion;
