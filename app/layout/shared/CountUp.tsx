"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  prefix?: string;
  suffix?: string;
  /** How long the count takes, in milliseconds. */
  duration?: number;
};

/**
 * Counts from 0 up to `value` the first time it scrolls into view.
 *
 * The final value is what renders on the server, so the number is correct without
 * JavaScript. Reduced-motion users keep that final value and skip the animation.
 */
export default function CountUp({ value, prefix = "", suffix = "", duration = 900 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let frame = 0;

    // Begin at zero before the first paint, so the count is never preceded by a flash
    // of the final number. Scheduling it keeps setState out of the effect body.
    const resetFrame = requestAnimationFrame(() => setDisplay(0));

    const countUp = () => {
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3; // ease-out, so it settles gently
        setDisplay(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        countUp();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(resetFrame);
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {`${prefix}${display}${suffix}`}
    </span>
  );
}
