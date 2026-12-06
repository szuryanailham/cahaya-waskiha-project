import type { Metadata } from "next";
import Link from "next/link";
import { whatsapp, whatsappInquiry } from "../contact";
import Navbar from "../navbar";
import SiteFooter from "../site-footer";
import ToursSection from "../tours-section";
import TourTabs from "./tour-tabs";

import { canonicalAlternates } from "../seo";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/paket-wisata-jogja"),
  title: "Paket Wisata Jogja dengan Sopir | Cahaya Waskitha Jogja",
  description:
    "Pilih paket wisata Jogja dengan mobil dan sopir pribadi. Lihat pilihan rute Borobudur, Merapi, city tour, dan pantai, lalu tanyakan harga via WhatsApp.",
};

export default function PaketWisataJogja() {
  return (
    <>
      <Navbar activePage="tours" />
      <main>
        <section
          aria-labelledby="tour-page-heading"
          className="bg-ocean-ink bg-[linear-gradient(to_right,rgba(10,43,64,0.98),rgba(7,87,125,0.85)),url('/background-image.png')] bg-cover bg-center px-5 py-12 text-white sm:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px]">
            <h1 id="tour-page-heading" className="max-w-2xl text-3xl/tight font-bold text-balance sm:text-4xl/tight lg:text-5xl/tight">
              Paket Wisata Jogja dengan Mobil dan Sopir Pribadi
            </h1>
            <p className="mt-4 max-w-xl text-base/relaxed text-ocean-line">
              Pilih rute Borobudur, Merapi, city tour, atau pantai. Anda juga bisa menyusun rute sendiri sesuai tujuan dan jadwal perjalanan.
            </p>
            <a
              href={whatsappInquiry("tours")}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-300 px-4 py-2 text-center text-sm font-bold text-ocean-ink hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Tanya Paket Wisata
            </a>
            <div className="mt-4 flex flex-wrap gap-x-5">
              <Link href="/rental-mobil-jogja" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
                Rental Mobil Jogja
              </Link>
              <Link href="/kontak" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
                Kontak Kami
              </Link>
            </div>
          </div>
        </section>
        <TourTabs>
          <ToursSection
            whatsapp={whatsapp}
            heading="Paket Wisata Keluarga Jogja"
            description="Jelajahi Jogja lebih praktis dengan mobil bersama keluarga, rekan kantor, atau rombongan kecil lainnya. Pilih paket wisata yang sesuai dengan rencana perjalanan Anda."
          />
        </TourTabs>
      </main>
      <SiteFooter service="tours" />
    </>
  );
}
