import SiteFooter from "../site-footer";
import type { Metadata } from "next";
import { whatsapp } from "../contact";
import Navbar from "../navbar";
import RentalFaq from "../rental-faq";
import UnitsSection from "../units-section";

import { canonicalAlternates } from "../seo";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/rental-mobil-jogja"),
  title: "Rental Mobil Jogja dengan Sopir | Cahaya Waskitha Jogja",
  description:
    "Sewa mobil di Jogja dengan sopir dan BBM untuk paket 12 jam di wilayah DIY. Lihat pilihan armada dan tarif Cahaya Waskitha Jogja, lalu cek ketersediaan via WhatsApp.",
};

export default function RentalMobilJogja() {
  const availabilityMessage = encodeURIComponent(
    "Halo Cahaya Waskitha Jogja, saya ingin cek ketersediaan rental mobil dengan sopir.",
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
                Paket sewa mobil 12 jam di Daerah Istimewa Yogyakarta (DIY) sudah termasuk sopir dan BBM. Pilih mobil, Hiace, atau bus sesuai kebutuhan perjalanan Anda.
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
        <RentalFaq />
      </main>
      <SiteFooter />
    </>
  );
}
