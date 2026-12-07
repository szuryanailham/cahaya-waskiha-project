import type { Metadata } from "next";
import Link from "next/link";
import { whatsapp } from "../../contact";
import Navbar from "../../navbar";
import { canonicalAlternates } from "../../seo";
import SiteFooter from "../../site-footer";
import { tours } from "../../tours";
import ToursSection from "../../tours-section";
import TourFaq from "../tour-faq";

const heading = "Paket Wisata Jogja 1 Hari Murah";
const description =
  "Cari paket wisata Jogja 1 hari murah dengan mobil dan sopir pribadi? Bandingkan harga dan pilihan rute Borobudur, Merapi, city tour, atau pantai.";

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
        <section aria-labelledby="harga-heading" className="mx-auto max-w-[1264px] px-5 pb-12 sm:px-8 lg:pb-18">
          <h2 id="harga-heading" className="text-2xl font-bold text-ocean-ink">Harga Paket Wisata Jogja 1 Hari</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-ocean-line bg-white">
            <table className="w-full text-left text-sm text-slate-700">
              <caption className="px-4 py-3 text-left font-semibold text-ocean-ink">Tarif paket 1 hari per mobil</caption>
              <thead className="bg-ocean-line/50 text-ocean-ink">
                <tr>
                  <th scope="col" className="px-4 py-3">Paket</th>
                  <th scope="col" className="px-4 py-3">Harga per mobil</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ocean-line">
                {tours.map(({ name, price }) => (
                  <tr key={name}>
                    <th scope="row" className="px-4 py-3 font-bold text-ocean-ink">{name}</th>
                    <td className="px-4 py-3 whitespace-nowrap">{price ?? "Sesuai rute"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <TourFaq />
      </main>
      <SiteFooter service="tours" />
    </>
  );
}
