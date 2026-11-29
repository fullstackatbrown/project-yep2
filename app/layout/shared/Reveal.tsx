"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Animation delay in milliseconds, used to stagger siblings. */
  delay?: number;
  className?: string;
};

/**
 * Fades content up the first time it scrolls into view.
 *
 * Content is visible in the initial HTML. The hidden state is only added after
 * mount, and only when the element is still below the fold, so nothing disappears
 * without JavaScript and nothing flashes on screen. Reduced-motion users never
 * get the hidden state at all.
 *
 * The classes are applied directly to the DOM rather than through state: this is a
 * one-time decoration, and re-rendering just to add a class would cascade renders.
 */
export default function Reveal({ children, delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    // Already on screen: keep it visible so there is no flash on load.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    // Without an observer there is no way to know when to reveal, so stay visible.
    if (typeof IntersectionObserver === "undefined") return;

    element.classList.add("reveal-pending");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.remove("reveal-pending");
        element.classList.add("reveal-in");
        observer.disconnect();
      },
      // Shrinking the root's bottom to 85% makes the observer fire on the same
      // line the check above uses.
      { rootMargin: "0px 0px -15% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className || undefined}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
