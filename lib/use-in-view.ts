"use client";

import { useEffect, useState, type RefObject } from "react";

export function useEnterViewportOnce(
  ref: RefObject<Element | null>,
  disabled = false,
): boolean {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (disabled || entered) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, disabled, entered]);

  return entered;
}
