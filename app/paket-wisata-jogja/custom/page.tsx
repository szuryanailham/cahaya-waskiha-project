import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../navbar";
import { canonicalAlternates } from "../../seo";
import SiteFooter from "../../site-footer";
import CustomTour from "../custom-tour";
import TourFaq from "../tour-faq";

const heading = "Paket Wisata Custom Jogja";
const description =
  "Susun paket wisata custom Jogja sesuai rute dan jadwal Anda. Pilih destinasi, armada, serta tanggal perjalanan, lalu minta penawaran melalui WhatsApp.";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/paket-wisata-jogja/custom"),
  title: `${heading} | Cahaya Waskitha Jogja`,
  description,
};

export default function PaketWisataCustomJogja() {
  return (
    <>
      <Navbar activePage="tours" tourPage="custom" />
      <main className="bg-slate-50">
        <div className="mx-auto max-w-[1264px] px-5 pt-6 sm:px-8">
          <Link href="/paket-wisata-jogja" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean underline underline-offset-4">
            <span aria-hidden="true">←</span> Paket Wisata Jogja
          </Link>
          <header className="mt-6 max-w-3xl">
            <h1 className="text-3xl/tight font-bold text-ocean-ink sm:text-4xl/tight lg:text-5xl/tight">
              {heading}
            </h1>
            <p className="mt-4 text-base/relaxed text-slate-700">{description}</p>
          </header>
        </div>

        <CustomTour />

        <section aria-labelledby="harga-custom-heading" className="mx-auto max-w-[1264px] px-5 pb-12 sm:px-8">
          <h2 id="harga-custom-heading" className="text-2xl font-bold text-ocean-ink">Harga Paket Wisata Custom</h2>
          <p className="mt-3 max-w-2xl text-base/relaxed text-slate-700">
            Harga dikonfirmasi berdasarkan rute, durasi perjalanan, dan armada yang dipilih. Cantumkan jumlah peserta dan titik jemput saat meminta penawaran, lalu konfirmasikan apakah tiket masuk dan biaya aktivitas termasuk.
          </p>
        </section>
        <TourFaq />
      </main>
      <SiteFooter service="tours" />
    </>
  );
}
