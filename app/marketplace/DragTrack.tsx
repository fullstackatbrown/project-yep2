import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

type Props = {
  children: (previewStep: number) => ReactNode;
  enabled: boolean;
  onLand: (step: number) => void;
};

export default function DragTrack({ children, enabled, onLand }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; start: number; stride: number } | null>(null);
  const frame = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [strideWidth, setStrideWidth] = useState(1);

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
  }, []);

  function start(event: PointerEvent<HTMLDivElement>) {
    const row = track.current;
    if (!enabled || !row || frame.current !== null || !event.isPrimary || event.button !== 0) return;
    const stride = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    if (stride <= 0) return;
    setStrideWidth(stride);
    gesture.current = { id: event.pointerId, start: event.clientX, stride };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const current = gesture.current;
    if (!current || current.id !== event.pointerId || !track.current) return;
    setOffset(event.clientX - current.start);
  }

  function release(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const current = gesture.current;
    if (!current || current.id !== event.pointerId) return;
    gesture.current = null;
    const distance = cancelled ? offset : event.clientX - current.start;
    const progress = -distance / current.stride;
    const step = cancelled ? 0 : Math.round(progress);
    const target = -step * current.stride;

    function finish() {
      // Recenter the track and advance its keyed cards in the same React update.
      setOffset(0);
      frame.current = null;
      if (step !== 0) onLand(step);
    }

    if (distance === target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const started = performance.now();
    function settle(now: number) {
      const elapsed = Math.min(1, (now - started) / 220);
      if (elapsed === 1) {
        finish();
        return;
      }
      setOffset(target + (distance - target) * (1 - elapsed) ** 3);
      frame.current = requestAnimationFrame(settle);
    }
    frame.current = requestAnimationFrame(settle);
  }

  // Whole strides are represented by recycled cards; only translate the fraction left over.
  const progress = -offset / strideWidth;
  const translation = (Math.round(progress) - progress) * strideWidth;

  return (
    <div
      className={`touch-pan-y touch-pinch-zoom overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_min(6%,3rem),black_calc(100%_-_min(6%,3rem)),transparent)] ${enabled ? "select-none cursor-grab active:cursor-grabbing" : ""}`}
      onPointerDown={start}
      onPointerMove={drag}
      onPointerUp={(event) => release(event)}
      onPointerCancel={(event) => release(event, true)}
      onLostPointerCapture={(event) => release(event, true)}
    >
      <div ref={track} style={{ transform: `translateX(${translation}px)` }} className="flex items-start justify-center gap-[clamp(0.75rem,2vw,2rem)]">
        {children(Math.round(progress))}
      </div>
    </div>
  );
}
