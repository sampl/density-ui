import * as React from "react";
import { motion } from "motion/react";

type AnimatedTextContentOptions = {
  animationKey?: React.Key;
  animate?: boolean;
  text: string;
};

const TEXT_ANIMATION_DELAY_SECONDS = 0.15;

function splitTextAtCommas(text: string) {
  const textParts: string[] = [];
  let textPartStart = 0;

  for (
    let characterIndex = 0;
    characterIndex < text.length;
    characterIndex += 1
  ) {
    if (text[characterIndex] === ",") {
      // Keep whitespace after a comma with the following text part. Trailing
      // whitespace inside a fading inline span can disappear at its boundary.
      textParts.push(text.slice(textPartStart, characterIndex + 1));
      textPartStart = characterIndex + 1;
    }
  }

  if (textPartStart < text.length) {
    textParts.push(text.slice(textPartStart));
  }

  return textParts.length > 0 ? textParts : [text];
}

export function useAnimatedTextContent({
  animationKey,
  animate: shouldAnimate = false,
  text,
}: AnimatedTextContentOptions) {
  const [animationState, setAnimationState] = React.useState(() => ({
    animationKey: shouldAnimate ? animationKey : null,
    isActive: shouldAnimate,
    text,
  }));

  React.useEffect(() => {
    // Text updates stay static until the caller explicitly requests another replay.
    if (animationState.animationKey !== animationKey) {
      setAnimationState({ animationKey, isActive: shouldAnimate, text });
    } else if (!shouldAnimate && animationState.isActive) {
      setAnimationState((currentAnimationState) => ({
        ...currentAnimationState,
        isActive: false,
      }));
    } else if (animationState.isActive && animationState.text !== text) {
      setAnimationState((currentAnimationState) => ({
        ...currentAnimationState,
        isActive: false,
      }));
    }
  }, [
    animationKey,
    animationState.animationKey,
    animationState.isActive,
    animationState.text,
    shouldAnimate,
    text,
  ]);

  const shouldRenderAnimation =
    shouldAnimate &&
    animationState.isActive &&
    animationState.animationKey === animationKey &&
    animationState.text === text;

  if (!shouldRenderAnimation) {
    return text;
  }

  return (
    <>
      {splitTextAtCommas(text).map((textPart, index) => (
        <motion.span
          key={`${String(animationKey)}-${index}-${textPart}`}
          animate={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ delay: index * TEXT_ANIMATION_DELAY_SECONDS }}
        >
          {textPart}
        </motion.span>
      ))}
    </>
  );
}
