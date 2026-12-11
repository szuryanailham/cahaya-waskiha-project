import type { Metadata } from "next";
import Link from "next/link";
import { whatsapp } from "../../contact";
import Navbar from "../../navbar";
import { canonicalAlternates } from "../../seo";
import SiteFooter from "../../site-footer";
import ToursSection from "../../tours-section";
import TourFaq from "../tour-faq";

const heading = "Paket Wisata Jogja 1 Hari Murah";
const description =
  "Cari paket wisata Jogja 1 hari murah dengan mobil dan sopir pribadi? Bandingkan tarif per pax dan pilihan rute Borobudur, Merapi, city tour, atau pantai.";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/paket-wisata-jogja/1-hari"),
  title: `${heading} | Cahaya Waskitha Jogja`,
  description,
};

export default function PaketWisataJogjaSatuHari() {
  return (
    <>
      <Navbar activePage="tours" tourPage="1-hari" />
      <main className="bg-slate-50">
        <div className="mx-auto max-w-[1264px] px-5 pt-6 sm:px-8">
          <Link href="/paket-wisata-jogja" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean underline underline-offset-4">
            <span aria-hidden="true">←</span> Paket Wisata Jogja
          </Link>
        </div>
        <ToursSection whatsapp={whatsapp} heading={heading} description={description} headingLevel={1} />
        <TourFaq />
      </main>
      <SiteFooter service="tours" />
    </>
  );
}
