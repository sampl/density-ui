import { animate, useMotionValue } from "motion/react";
import * as React from "react";

export type NumberAnimationProps = {
  animationKey?: React.Key;
  animate?: boolean;
  value: number;
};

const NUMBER_ANIMATION_DURATION_SECONDS = 0.75;

export function NumberAnimation({
  animationKey,
  animate: shouldAnimate = false,
  value,
}: NumberAnimationProps) {
  const motionValue = useMotionValue(shouldAnimate ? 0 : value);
  const [displayValue, setDisplayValue] = React.useState(motionValue.get());
  const hasMounted = React.useRef(false);
  const previousAnimationKey = React.useRef(animationKey);

  React.useEffect(() => {
    // Value updates show their final value; animationKey is the explicit replay trigger.
    const shouldReplay =
      hasMounted.current && previousAnimationKey.current !== animationKey;
    const shouldStartAnimation =
      shouldAnimate && (!hasMounted.current || shouldReplay);

    hasMounted.current = true;
    previousAnimationKey.current = animationKey;

    if (!shouldStartAnimation) {
      motionValue.set(value);
      setDisplayValue(value);
      return;
    }

    motionValue.set(0);
    setDisplayValue(0);
    const unsubscribe = motionValue.on("change", setDisplayValue);
    const animation = animate(motionValue, value, {
      duration: NUMBER_ANIMATION_DURATION_SECONDS,
    });

    return () => {
      animation.stop();
      unsubscribe();
    };
  }, [animationKey, motionValue, shouldAnimate, value]);

  return <>{Math.round(displayValue)}</>;
}
