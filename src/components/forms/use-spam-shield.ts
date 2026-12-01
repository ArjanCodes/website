import { onCleanup, onMount } from "solid-js";

/**
 * Counts how a visitor interacts with the page. `calculateSpamScore` returns
 * 0 to 1; forms treat 0.7 or more as a bot and silently skip the request.
 */
export const useSpamDetection = () => {
  const startTime = Date.now();
  let mouseMovements = 0;
  let keystrokes = 0;
  let pastes = 0;

  const onMouseMove = () => mouseMovements++;
  const onKeyDown = () => keystrokes++;
  const onPaste = () => pastes++;

  onMount(() => {
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("paste", onPaste);

    onCleanup(() => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("paste", onPaste);
    });
  });

  const calculateSpamScore = () => {
    let score = 0;
    if (Date.now() - startTime < 2000) score += 0.4;
    if (mouseMovements < 5) score += 0.3;
    if (keystrokes < 10) score += 0.2;
    if (pastes >= 2) score += 0.1;
    return Math.min(score, 1);
  };

  return { calculateSpamScore };
};
