"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("rental-top")?.firstElementChild;
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Kembali ke awal halaman"
      className="fixed right-[calc(max(1rem,env(safe-area-inset-right))+0.25rem)] bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.5rem)] z-40 grid size-12 place-items-center rounded-full border-2 border-white bg-ocean text-white shadow-lg active:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean md:hidden"
      onClick={() => {
        document.getElementById("rental-top")?.focus({ preventScroll: true });
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
      }}
    >
      <ArrowUp aria-hidden="true" className="size-6" />
    </button>
  );
}
