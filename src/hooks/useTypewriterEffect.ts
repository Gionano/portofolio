"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface UseTypewriterOptions {
  /** Characters rendered per tick */
  speed?: number;
  /** Milliseconds between ticks */
  delay?: number;
  /** Callback fired when the full text has been rendered */
  onComplete?: () => void;
}

export function useTypewriterEffect(
  text: string,
  options: UseTypewriterOptions = {}
) {
  const { speed = 2, delay = 20, onComplete } = options;
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const indexRef = useRef(0);
  const onCompleteRef = useRef(onComplete);

  // Keep the callback ref fresh without re-triggering the effect
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const reset = useCallback(() => {
    setDisplayedText("");
    indexRef.current = 0;
    setIsTyping(false);
  }, []);

  useEffect(() => {
    if (!text) {
      reset();
      return;
    }

    indexRef.current = 0;
    setDisplayedText("");
    setIsTyping(true);

    const interval = setInterval(() => {
      indexRef.current += speed;
      if (indexRef.current >= text.length) {
        setDisplayedText(text);
        setIsTyping(false);
        clearInterval(interval);
        onCompleteRef.current?.();
      } else {
        setDisplayedText(text.slice(0, indexRef.current));
      }
    }, delay);

    return () => clearInterval(interval);
  }, [text, speed, delay, reset]);

  return { displayedText, isTyping, reset };
}
