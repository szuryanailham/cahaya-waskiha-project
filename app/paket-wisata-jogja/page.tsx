import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../navbar";
import { canonicalAlternates } from "../seo";
import SiteFooter from "../site-footer";

const heading = "Paket Wisata Jogja";
const description = "Bandingkan paket wisata Jogja 1 hari, 2 hari 1 malam, dan paket custom. Pilih durasi dan rute yang sesuai dengan rencana perjalanan Anda.";

const options = [
  {
    title: "Paket Wisata Jogja 1 Hari",
    href: "/paket-wisata-jogja/1-hari",
    image: "/wisata/1-borobudor.png",
    description: "Untuk perjalanan pulang-pergi dalam satu hari. Pilih salah satu rute Borobudur, Merapi, city tour, atau pantai.",
    pricing: "Tarif per pax berdasarkan jumlah peserta",
    linkText: "Lihat Paket 1 Hari",
  },
  {
    title: "Paket Wisata Jogja 2 Hari 1 Malam",
    href: "/paket-wisata-jogja/2-hari-1-malam",
    image: "/wisata/5-pantain-selatan-2.png",
    description: "Untuk menjelajahi lebih banyak tempat dalam dua hari. Bandingkan tiga itinerary bertema budaya, pantai, dan petualangan.",
    pricing: "Tarif per orang untuk 2, 4, 6, atau 10 peserta",
    linkText: "Lihat Paket 2 Hari 1 Malam",
  },
  {
    title: "Paket Wisata Custom Jogja",
    href: "/paket-wisata-jogja/custom",
    image: "/wisata/10-costum-trip.png",
    description: "Untuk perjalanan dengan jadwal dan tujuan pilihan sendiri. Tentukan destinasi, armada, dan tanggal keberangkatan.",
    pricing: "Penawaran sesuai rute, durasi, dan armada",
    linkText: "Lihat Paket Custom",
  },
];

export const metadata: Metadata = {
  title: `${heading} | Cahaya Waskitha Jogja`,
  description,
  alternates: canonicalAlternates("/paket-wisata-jogja"),
};

export default function PaketWisataJogja() {
  return (
    <>
      <Navbar activePage="tours" tourPage="overview" />
      <main className="bg-slate-50 px-5 py-12 sm:px-8 lg:py-18">
        <div className="mx-auto max-w-[1200px]">
          <header className="mb-8 grid items-end gap-3 md:grid-cols-[1.2fr_1fr] md:gap-8">
            <h1 className="text-3xl/tight font-bold text-ocean-ink lg:text-4xl/tight">{heading}</h1>
            <p className="text-base/relaxed text-slate-700 md:text-right">{description}</p>
          </header>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {options.map(({ title, href, image, description, pricing, linkText }) => (
              <li key={href} className="flex flex-col overflow-hidden rounded-2xl border border-ocean-line bg-white shadow-sm shadow-ocean-ink/10">
                <div className="relative aspect-[4/3] bg-ocean-line">
                  <Image src={image} alt="" fill sizes="(min-width: 1280px) 387px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg/6 font-bold text-ocean-ink">{title}</h2>
                  <p className="mt-2 text-sm/relaxed text-slate-700">{description}</p>
                  <div className="mt-auto pt-5">
                    <p className="rounded-xl bg-amber-50 px-3 py-2.5 text-sm text-slate-700">{pricing}</p>
                    <Link href={href} className="mt-3 flex min-h-11 items-center justify-center rounded-xl bg-ocean px-3 text-center text-sm font-semibold text-white hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean">
                      {linkText}
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter service="tours" />
    </>
  );
}
