import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { whatsapp } from "../../contact";
import Navbar from "../../navbar";
import { canonicalAlternates } from "../../seo";
import SiteFooter from "../../site-footer";
import TourFaq from "../tour-faq";

const title = "Paket Tour Jogja 2 Hari 1 Malam";
const description = "Bandingkan tiga pilihan paket wisata ke Jogja 2 hari 1 malam. Lihat itinerary harian dan harga per orang untuk rombongan 2, 4, 6, atau 10 peserta.";

const packages = [
  {
    id: "A",
    theme: "Jogja Klasik & Petualangan",
    description: "Kombinasi wisata budaya, alam, dan kota dalam satu perjalanan.",
    image: "/wisata/1-borobudor.png",
    itinerary: [
      { day: 1, destinations: ["Candi Borobudur", "VW Safari Borobudur", "Ledok Sambi", "Malioboro"] },
      { day: 2, destinations: ["Lava Tour Merapi", "Prambanan", "Tebing Breksi", "Oleh-oleh khas Jogja"] },
    ],
    prices: [
      { participants: 2, amount: 1785000 },
      { participants: 4, amount: 1025000 },
      { participants: 6, amount: 1032000, confirm: true },
      { participants: 10, amount: 977000 },
    ],
  },
  {
    id: "B",
    theme: "Jogja Pantai & Alam",
    description: "Nikmati keindahan pantai selatan dan spot alam Jogja.",
    image: "/wisata/5-pantain-selatan-2.png",
    itinerary: [
      { day: 1, destinations: ["Pantai Drini", "Pantai Sadranan", "On the Rock", "Obelix Sea View"] },
      { day: 2, destinations: ["Hutan Pinus", "HeHa Sky View", "Malioboro", "Oleh-oleh khas Jogja"] },
    ],
    prices: [
      { participants: 2, amount: 1648000 },
      { participants: 4, amount: 948000 },
      { participants: 6, amount: 837000 },
      { participants: 10, amount: 818000 },
    ],
  },
  {
    id: "C",
    theme: "Jogja Petualangan & Budaya",
    description: "Jelajah alam Merapi dan pesona budaya Jogja.",
    image: "/wisata/2-merapi-adventure.png",
    itinerary: [
      { day: 1, destinations: ["Lava Tour Merapi", "Ledok Sambi", "HeHa Sky View", "Malioboro"] },
      { day: 2, destinations: ["Keraton Jogja", "Tamansari", "Gembira Loka Zoo", "Oleh-oleh khas Jogja"] },
    ],
    prices: [
      { participants: 2, amount: 1899000 },
      { participants: 4, amount: 1093000 },
      { participants: 6, amount: 1052000 },
      { participants: 10, amount: 1016000 },
    ],
  },
];

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export const metadata: Metadata = {
  title: `${title} | Cahaya Waskitha Jogja`,
  description,
  alternates: canonicalAlternates("/paket-wisata-jogja/2-hari-1-malam"),
};

export default function PaketTourDuaHari() {
  return (
    <>
      <Navbar activePage="tours" tourPage="2-hari-1-malam" />
      <main className="bg-slate-50">
        <div className="mx-auto max-w-[1264px] px-5 pt-6 sm:px-8">
          <Link href="/paket-wisata-jogja" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean underline underline-offset-4">
            <span aria-hidden="true">←</span> Paket Wisata Jogja
          </Link>
        </div>
        <div className="mx-auto max-w-[1264px] px-5 py-12 sm:px-8 lg:py-18">
          <header className="mb-8 grid items-end gap-3 md:grid-cols-[1.2fr_1fr] md:gap-8">
            <h1 className="text-3xl/tight font-bold text-ocean-ink lg:text-4xl/tight">{title}</h1>
            <div className="md:text-right">
              <p className="text-base/relaxed text-slate-700">{description}</p>
              <Link
                href="/paket-wisata-jogja/custom#custom-tour-heading"
                className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-ocean underline underline-offset-4 hover:text-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
              >
                Susun rute sendiri lewat Custom Tour
              </Link>
            </div>
          </header>

          <section aria-labelledby="itinerary-heading">
            <h2 id="itinerary-heading" className="text-2xl font-bold text-ocean-ink">Itinerary Jogja 2 Hari 1 Malam</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {packages.map(({ id, theme, description, image, itinerary }) => (
                <article key={id} className="flex flex-col overflow-hidden rounded-2xl border border-ocean-line bg-white shadow-sm shadow-ocean-ink/10">
                  <div className="relative aspect-[4/3] bg-ocean-line">
                    <Image src={image} alt="" fill sizes="(min-width: 1280px) 387px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col px-5 py-5">
                    <h3 className="text-xl font-bold text-ocean-ink">Paket {id} <span className="mt-1 block text-base">{theme}</span></h3>
                    <p className="mt-2 text-sm/relaxed text-slate-700">{description}</p>
                    <div className="mt-4 space-y-4 border-t border-ocean-line pt-4">
                      {itinerary.map(({ day, destinations }) => (
                        <div key={day}>
                          <h4 className="font-bold text-ocean-ink">Hari {day}</h4>
                          <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm/relaxed text-slate-700">
                            {destinations.map((destination) => <li key={destination}>{destination}</li>)}
                          </ol>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto pt-5">
                      <a
                        href={`${whatsapp}?text=${encodeURIComponent(`Halo Cahaya Waskitha Jogja, saya ingin menanyakan Paket ${id} untuk tour Jogja 2 hari 1 malam.`)}`}
                        className="flex min-h-11 items-center justify-center rounded-xl bg-ocean px-3 text-center text-sm font-semibold text-white hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
                      >
                        Tanya Paket {id} via WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="harga-heading" className="mt-10">
            <h2 id="harga-heading" className="text-2xl font-bold text-ocean-ink">Harga Paket Tour Jogja 2 Hari 1 Malam</h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-ocean-line bg-white">
              <table className="w-full min-w-[30rem] text-left text-sm text-slate-700">
                <caption className="px-4 py-3 text-left font-semibold text-ocean-ink">Tarif per orang berdasarkan jumlah peserta</caption>
                <thead className="bg-ocean-line/50 text-ocean-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3">Paket</th>
                    {packages[0].prices.map(({ participants }) => (
                      <th key={participants} scope="col" className="px-4 py-3">{participants} peserta</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ocean-line">
                  {packages.map(({ id, prices }) => (
                    <tr key={id}>
                      <th scope="row" className="px-4 py-3 font-bold text-ocean-ink">Paket {id}</th>
                      {prices.map(({ participants, amount, confirm }) => (
                        <td key={participants} className="px-4 py-3 whitespace-nowrap">
                          {rupiah.format(amount)}{confirm && <sup><a href="#catatan-harga" aria-label="Catatan harga Paket A untuk 6 peserta">*</a></sup>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p id="catatan-harga" className="mt-3 text-sm/relaxed text-slate-700">
              * Harga Paket A untuk 6 peserta perlu dikonfirmasi karena lebih tinggi dari tarif per orang untuk 4 peserta.
            </p>
            <p className="mt-2 text-sm/relaxed text-slate-700">
              Saat menghubungi kami, konfirmasikan cakupan hotel, transportasi, makan, tiket masuk, dan ketentuan pemesanan.
            </p>
          </section>
        </div>
        <TourFaq />
      </main>
      <SiteFooter service="tours" />
    </>
  );
}
