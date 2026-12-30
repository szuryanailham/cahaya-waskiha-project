"use client";

import { useRef, useState } from "react";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";

const photos = [
  ["IMG-20260911-WA0021.webp", "Rombongan menikmati piknik dengan latar pegunungan", "col-span-2 aspect-[3/2] lg:col-span-1 lg:aspect-auto"],
  ["IMG-20260820-WA0029.webp", "Wisatawan menaiki mobil klasik merah", "row-span-2 aspect-[3/4] lg:col-start-2 lg:row-start-1"],
  ["IMG-20260816-WA0004.webp", "Penumpang di samping minibus putih di bawah pepohonan", ""],
  ["IMG-20260904-WA0012.webp", "Minibus putih di depan gedung", ""],
  ["IMG-20261111-WA0021.webp", "Minibus hitam di area parkir yang rindang", "aspect-[3/4] lg:aspect-auto"],
  ["IMG-20260929-WA0036.webp", "Mobil putih di area parkir terbuka", "lg:col-start-4 aspect-[3/4] lg:row-span-2 lg:row-start-1"],
  ["IMG-20261204-WA0033.webp", "Pengemudi berdiri di samping mobil hitam", "lg:col-start-5 aspect-[3/4] lg:row-span-2 lg:row-start-1"],
  ["documentasi-8.webp", "Rombongan keluarga berfoto bersama di jalan permukiman", "aspect-[3/4] lg:col-start-6 lg:row-span-2 lg:row-start-1"],
];

export default function TravelGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  return (
    <section aria-labelledby="gallery-heading" className="bg-slate-50 px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-sm font-bold tracking-wider text-ocean">GALERI FOTO</p>
        <h2 id="gallery-heading" className="mt-3 text-3xl/tight font-bold lg:text-4xl/tight">
          Dokumentasi Perjalanan
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6 lg:grid-rows-2">
          {photos.map(([file, alt, layout], index) => (
            <button
              key={file}
              type="button"
              aria-haspopup="dialog"
              aria-label={`Perbesar foto ${alt}`}
              onClick={() => {
                setSelected(index);
                dialog.current?.showModal();
              }}
              className={`group relative cursor-zoom-in overflow-hidden rounded-2xl bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean ${layout}`}
            >
              <Image
                src={`/documentasi/${file}`}
                alt={alt}
                fill
                sizes={index === 0 ? "(min-width: 1024px) 17vw, 100vw" : "(min-width: 1024px) 17vw, 50vw"}
                style={file === "documentasi-8.webp" ? { objectPosition: "50% 75%" } : undefined}
                className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Pratinjau foto dokumentasi"
        className="m-auto max-h-none max-w-none overflow-hidden bg-transparent text-white backdrop:bg-slate-950/90"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => {
          setSelected(null);
          setZoomed(false);
        }}
      >
        <button
          type="button"
          aria-label="Tutup foto"
          onClick={() => dialog.current?.close()}
          className="fixed top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-black/70 hover:bg-black"
        >
          <X aria-hidden="true" />
        </button>
        {selected !== null && (
          <div className="max-h-[80dvh] max-w-[94vw] overflow-auto overscroll-contain rounded-xl">
            <button
              type="button"
              aria-label={zoomed ? "Perkecil foto" : "Perbesar foto dua kali"}
              onClick={() => setZoomed(!zoomed)}
              className={zoomed ? "block cursor-zoom-out" : "block cursor-zoom-in"}
            >
              <Image
                src={`/documentasi/${photos[selected][0]}`}
                alt={photos[selected][1]}
                width={1920}
                height={1080}
                unoptimized
                className={zoomed ? "h-auto max-h-[160dvh] w-[188vw] max-w-none object-contain" : "h-auto max-h-[80dvh] w-[94vw] max-w-none object-contain"}
              />
              <span className="fixed top-3 right-16 grid size-11 place-items-center rounded-full bg-black/70">
                {zoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
              </span>
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
