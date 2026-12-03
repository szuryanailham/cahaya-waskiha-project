"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/rental-mobil-cahaya-waskitha-jogja.png",
    alt: "Rental mobil Jogja nyaman dan terpercaya di Cahaya Waskitha Jogja",
  },
  {
    src: "/transportasi-cahaya-waskitha-jogja.png",
    alt: "Solusi transportasi praktis di Jogja. Jelajahi Jogja lebih mudah.",
  },
];

const slideDelay = 5000;

export default function HeroSlider({ whatsapp }: { whatsapp: string }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (hovered || focused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, slideDelay);

    return () => window.clearTimeout(timer);
  }, [activeSlide, hovered, focused]);

  return (
    <section
      aria-label="Slider rental mobil Jogja"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={slide.src} className="relative w-full shrink-0" inert={index !== activeSlide}>
              <Image
                src={slide.src}
                alt={slide.alt}
                width={2698}
                height={1200}
                sizes="100vw"
                loading="eager"
                fetchPriority={index === 0 ? "high" : undefined}
                className="block h-auto w-full"
              />
              <a
                href={whatsapp}
                aria-label="Pesan rental mobil via WhatsApp"
                className="absolute top-[75.6%] left-[4.4%] h-[9.7%] min-h-6 w-[15.8%] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
