"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export type TourPage = "overview" | "1-hari" | "2-hari-1-malam" | "custom";

export default function TourMenu({ tourPage }: { tourPage?: TourPage }) {
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      const menu = menuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }

    document.addEventListener("click", closeOnOutsideClick, true);
    return () => document.removeEventListener("click", closeOnOutsideClick, true);
  }, []);

  return (
    <details ref={menuRef} className="group relative">
      <summary className={`flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-md hover:text-ocean focus-visible:outline-2 focus-visible:outline-ocean desktop-nav:min-h-[82px] [&::-webkit-details-marker]:hidden ${tourPage ? "text-ocean" : ""}`}>
        Paket Wisata Jogja
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 shrink-0 group-open:rotate-180">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </summary>
      <div className="mt-1 border-l border-ocean-line pl-3 desktop-nav:absolute desktop-nav:top-full desktop-nav:left-0 desktop-nav:z-20 desktop-nav:mt-0 desktop-nav:rounded-xl desktop-nav:border desktop-nav:bg-white desktop-nav:p-1 desktop-nav:shadow-lg">
        <Link
          href="/paket-wisata-jogja"
          aria-current={tourPage === "overview" ? "page" : undefined}
          className="block rounded-lg px-3 py-2.5 text-sm hover:bg-slate-50 aria-[current=page]:text-ocean"
        >
          Semua Paket Wisata Jogja
        </Link>
        <Link
          href="/paket-wisata-jogja/1-hari"
          aria-current={tourPage === "1-hari" ? "page" : undefined}
          className="block rounded-lg px-3 py-2.5 text-sm hover:bg-slate-50 aria-[current=page]:text-ocean"
        >
          Paket Wisata Jogja 1 Hari Murah
        </Link>
        <Link
          href="/paket-wisata-jogja/2-hari-1-malam"
          aria-current={tourPage === "2-hari-1-malam" ? "page" : undefined}
          className="block rounded-lg px-3 py-2.5 text-sm hover:bg-slate-50 aria-[current=page]:text-ocean"
        >
          Paket Wisata Jogja 2 Hari 1 Malam
        </Link>
        <Link
          href="/paket-wisata-jogja/custom"
          aria-current={tourPage === "custom" ? "page" : undefined}
          className="block rounded-lg px-3 py-2.5 text-sm hover:bg-slate-50 aria-[current=page]:text-ocean"
        >
          Paket Wisata Custom Jogja
        </Link>
      </div>
    </details>
  );
}
