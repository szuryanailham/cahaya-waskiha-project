"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export default function StoryCarousel({ header, children, reviews = false }: { reviews?: boolean; header: ReactNode; children: ReactNode }) {
  const trackId = reviews ? "review-track" : "story-track";
  const label = reviews ? "Ulasan" : "Cerita";
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [positions, setPositions] = useState<number[]>([]);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);

  useEffect(() => {
    const element = track.current!;
    function measure() {
      const max = element.scrollWidth - element.clientWidth;
      const stops = new Set(Array.from(element.children, (card) =>
        Math.min((card as HTMLElement).offsetLeft, max)
      ));
      setPositions([...stops]);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = track.current!;
    function sync() {
      const midpoint = positions.findIndex((left, index) =>
        index > 0 && element.scrollLeft < (left + positions[index - 1]) / 2
      );
      setActive(midpoint === -1 ? positions.length - 1 : midpoint - 1);
    }
    if (positions.length) sync();
    element.addEventListener("scroll", sync);
    return () => element.removeEventListener("scroll", sync);
  }, [positions]);

  useEffect(() => {
    if (positions.length < 2 || hovered || focused || touching) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (document.hidden || motion.matches) return;
      track.current?.scrollTo({ left: positions[(active + 1) % positions.length] });
    }, 7000);
    return () => window.clearInterval(timer);
  }, [active, positions, hovered, focused, touching]);

  function goTo(index: number) {
    if (positions[index] !== undefined) track.current?.scrollTo({ left: positions[index] });
  }

  return (
    <div
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => setFocused(event.currentTarget.contains(event.relatedTarget))}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => setTouching(false)}
      onTouchCancel={() => setTouching(false)}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          goTo(active + (event.key === "ArrowLeft" ? -1 : 1));
        }
      }}
    >
      <div className="mb-6 flex flex-col items-end justify-between gap-4 md:flex-row">
        {header}
        <div className="flex gap-2">
          {[-1, 1].map((step) => {
            const Icon = step < 0 ? ArrowLeft : ArrowRight;
            return (
              <button
                key={step}
                type="button"
                aria-label={`${label} ${step < 0 ? "sebelumnya" : "berikutnya"}`}
                aria-controls={trackId}
                aria-disabled={positions[active + step] === undefined}
                onClick={() => goTo(active + step)}
                className="grid size-11 cursor-pointer place-items-center rounded-full border border-ocean-line bg-white text-ocean hover:border-ocean aria-disabled:cursor-default aria-disabled:opacity-40"
              >
                <Icon aria-hidden="true" size={20} />
              </button>
            );
          })}
        </div>
      </div>
      <div
        id={trackId}
        ref={track}
        role="group"
        aria-label={reviews ? "Ulasan pelanggan" : "Cerita perjalanan"}
        tabIndex={0}
        className={`relative grid grid-flow-col snap-x snap-mandatory gap-4 overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none] ${reviews ? "auto-cols-[min(85%,18rem)]" : "auto-cols-[90%] md:auto-cols-[calc((100%-1.5rem)/2)] md:gap-6 lg:auto-cols-[calc((100%-3rem)/3)]"}`}
      >
        {children}
      </div>
      <div className="mt-3 flex h-11 justify-center">
        {positions.map((left, index) => (
          <button
            key={left}
            type="button"
            aria-label={`Tampilkan halaman ${label.toLowerCase()} ${index + 1}`}
            aria-current={index === active ? "page" : undefined}
            aria-controls={trackId}
            onClick={() => goTo(index)}
            className="grid w-8 cursor-pointer place-items-center"
          >
            <span className={`h-2 rounded-full ${index === active ? "w-6 bg-ocean" : "w-2 bg-slate-400"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
