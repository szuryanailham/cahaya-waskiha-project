import SiteFooter from "../site-footer";
import type { Metadata } from "next";
import { whatsapp } from "../contact";
import Navbar from "../navbar";
import UnitsSection from "../units-section";

import { canonicalAlternates } from "../seo";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/rental-mobil-jogja"),
  title: "Rental Mobil Jogja dengan Sopir | Cahaya Waskitha Jogja",
  description:
    "Sewa mobil di Jogja untuk 12 jam termasuk sopir dan BBM. Lihat pilihan armada dan tarif Cahaya Waskitha Jogja, lalu cek ketersediaan via WhatsApp.",
};

export default function RentalMobilJogja() {
  const availabilityMessage = encodeURIComponent(
    "Halo Cahaya Waskitha Jogja, saya ingin cek ketersediaan rental mobil dengan sopir.",
  );
  const pickupMessage = encodeURIComponent(
    "Halo Cahaya Waskitha Jogja, apakah tersedia penjemputan di Stasiun Tugu Yogyakarta?",
  );

  return (
    <>
      <Navbar activePage="rental" />
      <main>
        <section
          aria-labelledby="rental-heading"
          className="relative isolate overflow-hidden rounded-b-3xl bg-ocean-ink px-5 pt-16 pb-10 text-white sm:px-8 md:pt-28 lg:pt-40 lg:pb-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,43,64,0.98),rgba(7,87,125,0.8)),url('/background-image.png')] bg-cover bg-center"
          />
          <div className="mx-auto grid max-w-[1200px] items-end gap-7 md:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-amber-300 uppercase">
                <span aria-hidden="true" className="h-0.5 w-5 bg-current" />
                CW Transport
              </p>
              <h1 id="rental-heading" className="mt-4 max-w-xl text-3xl/tight font-bold sm:text-4xl/tight lg:text-5xl/tight">
                Rental Mobil Jogja dengan Sopir
              </h1>
            </div>
            <div className="border-l-2 border-amber-300 pl-4 sm:pl-5">
              <p className="max-w-lg text-base/relaxed text-ocean-line">
                Sewa mobil di Jogja dengan sopir dan BBM untuk 12 jam dalam kota. Pilih mobil, Hiace, atau bus sesuai kebutuhan perjalanan Anda.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={`${whatsapp}?text=${availabilityMessage}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-300 px-4 py-2 text-center text-sm font-bold text-ocean-ink hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Cek Ketersediaan via WhatsApp
                </a>
                <a href="#unit-armada" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white hover:underline">
                  Lihat Armada <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <UnitsSection whatsapp={whatsapp} catalog />
        <section aria-labelledby="rental-faq" className="bg-linear-to-b from-slate-50 to-white px-5 py-12 text-ocean-ink sm:px-8 lg:py-20">
          <div className="mx-auto max-w-[1200px]">
            <h2 id="rental-faq" className="max-w-xl text-3xl/tight font-bold tracking-tight sm:text-4xl/tight">
              Pertanyaan tentang sewa mobil di Jogja
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-3xl border border-ocean-line bg-white p-6 shadow-sm shadow-ocean-ink/5 sm:p-8">
                <span className="grid size-12 place-items-center rounded-xl bg-amber-100 text-ocean-ink">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-6">
                    <path d="m5 10 1.5-4.5h11L19 10M5 16v2m14-2v2M7 13h.01M17 13h.01" />
                    <rect x="4" y="10" width="16" height="6" rx="2" />
                  </svg>
                </span>
                <h3 className="mt-5 text-xl/tight font-bold">Apakah harga sewa sudah termasuk sopir dan BBM?</h3>
                <p className="mt-3 leading-relaxed text-slate-700">
                  Ya. Tarif paket sewa mobil <strong>12 jam</strong> untuk perjalanan dalam kota Jogja sudah termasuk <strong>mobil, sopir, dan BBM</strong>.
                </p>
              </article>
              <article className="rounded-3xl bg-ocean-ink p-6 text-white shadow-sm shadow-ocean-ink/15 sm:p-8">
                <span className="grid size-12 place-items-center rounded-xl bg-white/10 text-amber-300">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-6">
                    <rect x="5" y="3" width="14" height="15" rx="3" />
                    <path d="M5 10h14M12 3v7m-4 8-2 3m10-3 2 3M9 14h.01M15 14h.01" />
                  </svg>
                </span>
                <h3 className="mt-5 text-xl/tight font-bold">Bisa dijemput di Stasiun Tugu Yogyakarta?</h3>
                <p className="mt-3 leading-relaxed text-ocean-line">
                  Untuk mengecek ketersediaan penjemputan di Stasiun Tugu, sertakan tanggal dan perkiraan jam tiba kereta saat menghubungi kami.
                </p>
                <a href={`${whatsapp}?text=${pickupMessage}`} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-4 py-2 text-sm font-bold text-ocean-ink hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                    <path d="M20 11a7 7 0 0 1-7 7H8l-4 3v-6a7 7 0 0 1-1-4 7 7 0 0 1 7-7h3a7 7 0 0 1 7 7Z" />
                    <path d="M8 11h7" />
                  </svg>
                  Konfirmasi via WhatsApp
                </a>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
