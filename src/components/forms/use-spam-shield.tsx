import { createSignal, onCleanup, onMount } from "solid-js";

interface SpamDetectionSignals {
  mouseMovements: number;
  keystrokes: number;
  startTime: number;
  clipboardEvents: number;
}

interface SpamDetection {
  calculateSpamScore: () => number;
  signals: SpamDetectionSignals;
}

export const useSpamDetection = (
  enableBehaviorTracking: boolean = true,
  minTimeSeconds: number = 2,
): SpamDetection => {
  const [signals, setSignals] = createSignal<SpamDetectionSignals>({
    mouseMovements: 0,
    keystrokes: 0,
    startTime: Date.now(),
    clipboardEvents: 0,
  });

  const handleMouseMove = () => {
    setSignals((prev) => ({
      ...prev,
      mouseMovements: prev.mouseMovements + 1,
    }));
  };

  const handleKeyDown = () => {
    setSignals((prev) => ({
      ...prev,
      keystrokes: prev.keystrokes + 1,
    }));
  };

  const handlePaste = () => {
    setSignals((prev) => ({
      ...prev,
      clipboardEvents: prev.clipboardEvents + 1,
    }));
  };

  onMount(() => {
    if (!enableBehaviorTracking) return;

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("paste", handlePaste);

    onCleanup(() => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("paste", handlePaste);
    });
  });

  const calculateSpamScore = (): number => {
    let score = 0;
    const currentSignals = signals();

    // Submit time < minTimeSeconds: +0.3
    const timeElapsed = (Date.now() - currentSignals.startTime) / 1000;
    if (timeElapsed < minTimeSeconds) {
      score += 0.4;
    }

    // Mouse movements < 5: +0.2
    if (currentSignals.mouseMovements < 5) {
      score += 0.3;
    }

    // Keystrokes < 10: +0.2
    if (currentSignals.keystrokes < 10) {
      score += 0.2;
    }

    // Multiple clipboard pastes (>= 2): +0.1
    if (currentSignals.clipboardEvents >= 2) {
      score += 0.1;
    }

    // Cap the score at 1.0
    return Math.min(score, 1.0);
  };

  return {
    calculateSpamScore,
    signals: signals(),
  };
};
