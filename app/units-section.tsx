"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const units = [
  { image: "/units/unit-1.png", name: "Grand Avanza / Xenia", price: "Rp 550.000" },
  { image: "/units/unit-2.png", name: "Avanza / Xenia FWD", price: "Rp 600.000" },
  { image: "/units/unit-3.png", name: "Innova Reborn", price: "Rp 850.000" },
  { image: "/units/unit-4.png", name: "Innova Zenix", price: "Rp 1.200.000" },
  { image: "/units/unit-5.png", name: "Hiace Commuter", price: "Rp 1.200.000" },
  { image: "/units/unit-6.png", name: "Hiace Premio", price: "Rp 1.400.000" },
  { image: "/units/unit-7.png", name: "Medium Bus", price: "Rp 1.800.000" },
  { image: "/units/unit-8.png", name: "Big Bus", price: "Rp 3.000.000" },
];

export default function UnitsSection({ whatsapp, catalog = false }: { whatsapp: string; catalog?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selectedUnit, setSelectedUnit] = useState<(typeof units)[number] | null>(null);

  return (
    <section
      id="unit-armada"
      aria-labelledby="units-heading"
      className={`relative isolate px-5 py-12 sm:px-8 lg:py-18 ${catalog ? "bg-slate-50 text-ocean-ink" : "bg-ocean text-white"}`}
    >
      {!catalog && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[url('/background-image.png')] bg-cover bg-center opacity-25"
        />
      )}
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto mb-8 max-w-xl text-center lg:mb-10">
          <h2 id="units-heading" className="text-3xl/tight font-bold lg:text-4xl/tight">
            {catalog ? "Pilihan Armada" : <>Pilihan Armada<br />Rental Mobil Jogja</>}
          </h2>
          <p className={`mt-3 text-base/relaxed ${catalog ? "text-slate-700" : "text-ocean-line"}`}>
            Paket 12 jam dalam kota Jogja sudah termasuk mobil, BBM, dan sopir.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {units.map((unit) => {
            const { image, name, price } = unit;
            const message = `Halo CW Transport, saya ingin menanyakan ketersediaan dan harga sewa ${name} untuk perjalanan di Jogja. Bisa dibantu?`;

            return (
              <li key={image} className="flex flex-col overflow-hidden rounded-2xl border border-ocean-line bg-white shadow-sm shadow-ocean-ink/10">
                <button
                  type="button"
                  aria-label={`Perbesar brosur ${name}`}
                  aria-haspopup="dialog"
                  className="group relative block w-full cursor-zoom-in focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                  onClick={() => {
                    setSelectedUnit(unit);
                    dialog.current?.showModal();
                  }}
                >
                  <Image
                    src={image}
                    alt={`Brosur armada ${name}`}
                    width={1080}
                    height={1080}
                    sizes="(min-width: 1280px) 285px, (min-width: 768px) 33vw, (min-width: 420px) 50vw, 100vw"
                    className="h-auto w-full"
                  />
                  <span aria-hidden="true" className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-ocean-ink/90 text-white group-hover:bg-ocean">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5">
                      <circle cx="10" cy="10" r="6" />
                      <path d="m15 15 5 5M7.5 10h5M10 7.5v5" />
                    </svg>
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-lg/6 font-bold text-ocean-ink">{name}</h3>
                  <p className="mt-1 text-sm text-slate-700">
                    <span className="font-semibold text-ocean">{price}</span> / 12 jam
                  </p>
                  <a
                    href={`${whatsapp}?text=${encodeURIComponent(message)}`}
                    aria-label={`Pesan ${name} via WhatsApp`}
                    className="mt-auto pt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
                  >
                    <span className="flex min-h-11 items-center justify-center rounded-xl bg-ocean px-3 text-center text-sm font-semibold text-white hover:bg-ocean-ink">
                      Pesan via WhatsApp
                    </span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="unit-lightbox-title"
        className="m-auto w-[min(calc(100vw-2rem),calc(100dvh-6rem),1080px)] max-w-none overflow-hidden rounded-2xl bg-white text-ocean-ink backdrop:bg-slate-950/80"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        onClose={() => setSelectedUnit(null)}
      >
        <div>
          <div className="flex items-center justify-between gap-3 px-4 py-1">
            <h2 id="unit-lightbox-title" className="text-sm font-semibold sm:text-base">
              {selectedUnit?.name ?? "Brosur armada"}
            </h2>
            <button
              type="button"
              aria-label="Tutup brosur"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-2xl hover:bg-ocean-line"
              onClick={() => dialog.current?.close()}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          {selectedUnit && (
            <Image
              src={selectedUnit.image}
              alt={`Brosur armada ${selectedUnit.name}`}
              width={1080}
              height={1080}
              sizes="(min-width: 1112px) 1080px, calc(100vw - 2rem)"
              className="h-auto w-full"
            />
          )}
        </div>
      </dialog>
    </section>
  );
}
