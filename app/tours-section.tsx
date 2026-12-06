import Image from "next/image";
import Link from "next/link";

const tours = [
  {
    name: "Borobudur Classic",
    image: "1-borobudor.png",
    price: "Rp 550.000",
    destinations: ["Candi Borobudur", "VW Safari Borobudur", "Candi Prambanan", "Tebing Breksi", "Pusat Oleh-Oleh"],
  },
  {
    name: "Merapi Adventure",
    image: "2-merapi-adventure.png",
    price: "Rp 550.000",
    destinations: ["Lava Tour Merapi", "Candi Prambanan", "HeHa Sky View", "PICTNIQ Land", "Pusat Oleh-Oleh"],
  },
  {
    name: "City Tour Jogja",
    image: "3.-city-tour.png",
    price: "Rp 550.000",
    destinations: ["Taman Sari", "Keraton Yogyakarta", "Candi Prambanan", "Tebing Breksi", "Pusat Oleh-Oleh"],
  },
  {
    name: "Pantai Selatan I",
    image: "4-pantain-selatan- 1.png",
    price: "Rp 550.000",
    destinations: ["Jeep Gumuk Pasir", "Pantai Depok", "Bukit Shoka", "Obelix Sea View", "Pusat Oleh-Oleh"],
  },
  {
    name: "Pantai Selatan II",
    image: "5-pantain-selatan-2.png",
    price: "Rp 600.000",
    destinations: ["On The Rock Cafe Drini", "Pantai Mesra", "Jeep Gumuk Pasir", "Obelix Sea View", "Pusat Oleh-Oleh"],
  },
  {
    name: "Adventure Fun",
    image: "6-goa-pindul.png",
    price: "Rp 600.000",
    destinations: ["Goa Pindul", "Jeep Hutan Pinus (Susur Sungai)", "HeHa Sky View", "Pictniq Land", "Pusat Oleh-Oleh"],
  },
  {
    name: "Pantai Timang",
    image: "7-pantai-timpang.png",
    price: "Rp 600.000",
    destinations: ["Pantai Timang", "On The Rock", "Pantai Drini", "Pantai Mesra", "Pusat Oleh-Oleh"],
  },
  {
    name: "Ibarbo & Pantai",
    image: "8-jeep-gumuk-pasir.png",
    price: "Rp 650.000",
    destinations: ["Ibarbo Park", "Jeep Gumuk Pasir", "Obelix Sea View", "Pusat Oleh-Oleh"],
  },
  {
    name: "Menoreh Explore",
    image: "9-sungai-mudal.png",
    price: "Rp 650.000",
    destinations: ["Tumpeng Menoreh", "Sungai Mudal", "Menoreh Dreamland", "Malioboro", "Pusat Oleh-Oleh"],
  },
  {
    name: "Custom Trip",
    image: "10-costum-trip.png",
    description: "Susun rute sesuai keinginan Anda. Konsultasikan destinasi dan rencana perjalanan dengan tim kami.",
  },
];

export default function ToursSection({ whatsapp, showCatalogLink = false }: { whatsapp: string; showCatalogLink?: boolean }) {
  return (
    <section id="paket-wisata" aria-labelledby="tours-heading" className="bg-slate-50 px-5 py-12 sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 grid items-end gap-3 md:grid-cols-[1.2fr_1fr] md:gap-8">
          <h2 id="tours-heading" className="text-3xl/tight font-bold text-ocean-ink lg:text-4xl/tight">
            Pilihan Paket Wisata Jogja
          </h2>
          <div className="md:text-right">
            <p className="text-base/relaxed text-slate-700">
              Jelajahi Jogja dengan mobil dan sopir pribadi. Pilih rute favorit atau susun perjalanan sendiri.
            </p>
            {showCatalogLink && (
              <Link
                href="/paket-wisata-jogja"
                className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean underline underline-offset-4 hover:text-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
              >
                Lihat Semua Paket Wisata <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tours.map(({ name, image, price, destinations, description }) => {
            const message = encodeURIComponent(`Halo CW Transport, saya ingin menanyakan paket wisata ${name}.`);

            return (
              <li key={name} className="flex flex-col overflow-hidden rounded-2xl border border-ocean-line bg-white shadow-sm shadow-ocean-ink/10">
                <div className="relative aspect-[4/3] bg-ocean-line">
                  <Image
                    src={`/wisata/${encodeURIComponent(image)}`}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 285px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg/6 font-bold text-ocean-ink">{name}</h3>

                  {destinations ? (
                    <ul role="list" className="mt-3 space-y-1.5 text-sm text-slate-700">
                      {destinations.map((destination) => (
                        <li key={destination} className="flex items-start gap-2">
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 size-4 shrink-0 text-amber-700">
                            <path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          {destination}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm/relaxed text-slate-700">{description}</p>
                  )}

                  <div className="mt-auto pt-5">
                    <p className="rounded-xl bg-amber-50 px-3 py-2.5 text-sm text-slate-700">
                      <span className="block text-xs">Harga Paket</span>
                      <span className="text-lg font-bold text-ocean-ink">{price ?? "Sesuai rute"}</span>
                      {price && " / mobil"}
                    </p>
                    <a
                      href={`${whatsapp}?text=${message}`}
                      aria-label={`Tanya paket ${name} via WhatsApp`}
                      className="mt-3 flex min-h-11 items-center justify-center rounded-xl bg-ocean px-3 text-center text-sm font-semibold text-white hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
                    >
                      {price ? "Tanya via WhatsApp" : "Konsultasi via WhatsApp"}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
