import { useEffect, useState, type CSSProperties } from "react";

import {
  PIXEL_GLYPH_HEIGHT,
  PIXEL_LOGO_TILES,
  PIXEL_LOGO_WIDTH,
  shouldAnimatePixelLogo,
  shouldPlayInitialPixelLogoAnimation,
} from "./pixelLogoData.mjs";
import styles from "./PixelLogo.module.css";

const PIXEL_LOGO_SESSION_KEY = "density-pixel-logo-animation-v1";

type PixelLogoProps = {
  animateOnLoad?: boolean;
  className?: string;
  href?: string;
  tone?: "inherit" | "text";
};

export const PixelLogo = ({
  animateOnLoad = false,
  className,
  href = "/",
  tone = "inherit",
}: PixelLogoProps) => {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [animationVersion, setAnimationVersion] = useState(0);
  const shouldAnimate = shouldAnimatePixelLogo({ hasInteracted });

  useEffect(() => {
    if (!animateOnLoad) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let hasAnimatedThisSession = false;

    try {
      hasAnimatedThisSession =
        window.sessionStorage.getItem(PIXEL_LOGO_SESSION_KEY) === "true";

      if (!hasAnimatedThisSession) {
        window.sessionStorage.setItem(PIXEL_LOGO_SESSION_KEY, "true");
      }
    } catch {
      // Private browsing or strict storage settings should not block the logo animation.
    }

    if (
      shouldPlayInitialPixelLogoAnimation({
        animateOnLoad,
        hasAnimatedThisSession,
        prefersReducedMotion,
      })
    ) {
      setHasInteracted(true);
    }
  }, [animateOnLoad]);

  const replayAnimation = () => {
    setHasInteracted(true);
    setAnimationVersion((currentVersion) => currentVersion + 1);
  };

  return (
    <a
      aria-label="Density"
      className={[styles.root, styles[tone], className]
        .filter(Boolean)
        .join(" ")}
      href={href}
      onFocus={replayAnimation}
      onMouseEnter={replayAnimation}
    >
      <svg
        aria-hidden="true"
        className={styles.mark}
        focusable="false"
        shapeRendering="crispEdges"
        viewBox={`0 0 ${PIXEL_LOGO_WIDTH} ${PIXEL_GLYPH_HEIGHT}`}
      >
        {PIXEL_LOGO_TILES.map((tile, tileIndex) => (
          <rect
            className={shouldAnimate ? styles.tileAnimating : styles.tile}
            height="1"
            key={`${animationVersion}-${tileIndex}`}
            style={{ "--pixel-order": tile.animationOrder } as CSSProperties}
            width="1"
            x={tile.column}
            y={tile.row}
          />
        ))}
      </svg>
    </a>
  );
};
