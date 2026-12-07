import Image from "next/image";
import Link from "next/link";
import { tours } from "./tours";

const catalogLink = "inline-flex min-h-11 items-center text-sm font-semibold text-ocean underline underline-offset-4 hover:text-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean";

export default function ToursSection({
  whatsapp,
  showCatalogLink = false,
  headingLevel = 2,
  heading = "Pilihan Paket Wisata Jogja",
  description = "Pilih paket wisata satu hari, dua hari satu malam, atau susun rute wisata sendiri.",
}: {
  whatsapp: string;
  showCatalogLink?: boolean;
  headingLevel?: 1 | 2;
  heading?: string;
  description?: string;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const PackageHeading = headingLevel === 1 ? "h2" : "h3";

  return (
    <section id="paket-wisata" aria-labelledby="tours-heading" className="bg-slate-50 px-5 py-12 sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 grid items-end gap-3 md:grid-cols-[1.2fr_1fr] md:gap-8">
          <Heading id="tours-heading" className="text-3xl/tight font-bold text-ocean-ink lg:text-4xl/tight">
            {heading}
          </Heading>
          <div className="md:text-right">
            <p className="text-base/relaxed text-slate-700">
              {description}
            </p>
            {showCatalogLink && (
              <div className="mt-2 flex flex-wrap gap-x-5 md:justify-end">
                <Link href="/paket-wisata-jogja/1-hari" className={catalogLink}>Wisata 1 Hari</Link>
                <Link href="/paket-wisata-jogja/2-hari-1-malam" className={catalogLink}>Wisata 2 Hari 1 Malam</Link>
                <Link href="/paket-wisata-jogja/custom" className={catalogLink}>Wisata Custom</Link>
              </div>
            )}
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tours.map(({ name, image, imageAlt, price, destinations, description }) => {
            const message = encodeURIComponent(`Halo CW Transport, saya ingin menanyakan paket wisata ${name}.`);

            return (
              <li key={name} className="flex flex-col overflow-hidden rounded-2xl border border-ocean-line bg-white shadow-sm shadow-ocean-ink/10">
                <div className="relative aspect-[4/3] bg-ocean-line">
                  <Image
                    src={`/wisata/${encodeURIComponent(image)}`}
                    alt={imageAlt ?? ""}
                    fill
                    sizes="(min-width: 1280px) 285px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <PackageHeading className="text-lg/6 font-bold text-ocean-ink">{name}</PackageHeading>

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
