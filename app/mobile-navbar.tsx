"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

export default function MobileNavbar({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: MouseEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      setIsOpen(false);
      if (navRef.current?.contains(document.activeElement)) {
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("click", closeOnOutsideClick, true);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOnOutsideClick, true);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <nav
      ref={navRef}
      className="desktop-nav:hidden"
      aria-label="Navigasi utama"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a[href]")) {
          setIsOpen(false);
        }
      }}
    >
      <div className="flex h-[60px] items-center justify-between px-4">
        <Link href="/" aria-label="CW Transport, Home">
          <Image src="/logo.png" alt="CW Transport" width={84} height={39} />
        </Link>
        <button
          ref={toggleRef}
          type="button"
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={isOpen}
          aria-controls={menuId}
          className="grid size-12 cursor-pointer place-items-center rounded-lg text-ocean hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-ocean"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="relative grid size-6 place-items-center" aria-hidden="true">
            <span className={`absolute h-0.5 w-6 rounded-full bg-current motion-safe:transition-transform motion-safe:duration-300 ${isOpen ? "rotate-45" : "-translate-y-[7px]"}`} />
            <span className={`absolute h-0.5 w-6 rounded-full bg-current motion-safe:transition-opacity motion-safe:duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute h-0.5 w-6 rounded-full bg-current motion-safe:transition-transform motion-safe:duration-300 ${isOpen ? "-rotate-45" : "translate-y-[7px]"}`} />
          </span>
        </button>
      </div>
      <div
        id={menuId}
        inert={!isOpen}
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-1 border-t border-ocean-line px-5 pt-3 pb-5 font-semibold [&>:not(:last-child)]:py-2.5">
            {children}
          </div>
        </div>
      </div>
    </nav>
  );
}
