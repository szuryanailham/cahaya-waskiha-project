import SiteFooter from "../site-footer";
import type { Metadata } from "next";
import { whatsapp } from "../contact";
import Navbar from "../navbar";
import UnitsSection from "../units-section";

export const metadata: Metadata = {
  title: "Rental Mobil Jogja | CW Transport",
  description: "Lihat pilihan mobil, Hiace, dan bus CW Transport untuk perjalanan di Jogja. Paket 12 jam dalam kota termasuk sopir dan BBM.",
};

export default function RentalMobilJogja() {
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
                Rental Mobil Jogja untuk Perjalanan Nyaman dan Praktis
              </h1>
            </div>
            <div className="border-l-2 border-amber-300 pl-4 sm:pl-5">
              <p className="max-w-lg text-base/relaxed text-ocean-line">
                Pilih mobil, Hiace, atau bus untuk liburan keluarga, perjalanan kantor, dan wisata rombongan di Jogja.
              </p>
              <a href="#unit-armada" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-4 text-sm font-bold text-ocean-ink hover:bg-amber-200">
                Lihat Armada <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>
        <UnitsSection whatsapp={whatsapp} catalog />
      </main>
      <SiteFooter />
    </>
  );
}
