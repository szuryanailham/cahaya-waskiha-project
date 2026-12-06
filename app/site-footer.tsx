import { cacheLife } from "next/cache";
import Image from "next/image";
import { mapsUrl, phone, whatsappInquiry, whatsappPhone } from "./contact";

export default async function SiteFooter({ service }: { service?: "rental" | "tours" }) {
  "use cache";
  cacheLife("days");

  const whatsapp = whatsappInquiry(service);
  const year = new Intl.DateTimeFormat("id-ID", { year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date());
  const phoneLink = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className="text-white">
      <section aria-labelledby="footer-contact-heading" className="bg-ocean px-5 py-10 sm:px-8 lg:py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="border-l-4 border-amber-300 pl-4 sm:pl-6">
            <h2 id="footer-contact-heading" className="text-2xl/tight font-bold sm:text-3xl/tight">
              Siap Merencanakan <span className="text-amber-300">Perjalananmu?</span>
            </h2>
            <p className="mt-2 text-sm/relaxed text-ocean-line sm:text-base/relaxed">
              Hubungi tim kami untuk memilih mobil atau paket wisata yang pas.
            </p>
          </div>
          <a
            href={whatsapp}
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-amber-300 px-6 py-3 text-sm font-bold text-ocean-ink hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Chat via WhatsApp
          </a>
        </div>
      </section>

      <div className="relative isolate bg-ocean-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(22,52,71,0.88),rgba(8,28,42,0.97)),url('/background-image.png')] bg-cover bg-center"
        />
        <div className="mx-auto max-w-3xl px-5 py-12 text-center sm:px-8 lg:py-16">
          <div className="mx-auto w-fit rounded-2xl bg-white px-4 py-2">
            <Image src="/logo.png" alt="Logo CW Transport" width={136} height={63} />
          </div>
          <h2 className="mt-5 text-xl/tight font-bold">CW Transport</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm/relaxed text-ocean-line sm:text-base/relaxed">
            Rental mobil dan paket wisata di Jogja dan sekitarnya. Pilih armada sesuai kebutuhan
            perjalanan keluarga, rombongan, atau kantor.
          </p>
          <ul role="list" aria-label="Kontak CW Transport" className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <li>
              <a href={whatsapp} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 px-4 hover:bg-white/10">
                <span className="font-semibold text-amber-300">WhatsApp</span> {whatsappPhone}
              </a>
            </li>
            <li>
              <a href={phoneLink} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 px-4 hover:bg-white/10">
                <span className="font-semibold text-amber-300">Telepon</span> {phone}
              </a>
            </li>
          </ul>
          <a href={mapsUrl} className="mt-3 inline-flex min-h-11 items-center font-semibold text-amber-300 hover:underline">
            Lokasi di Google Maps
          </a>
        </div>
        <div className="border-t border-white/15 py-3 pr-[calc(max(1rem,env(safe-area-inset-right))+4.5rem)] pl-5 sm:pl-8">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 text-xs text-ocean-line sm:text-sm">
            <p>© {year} CW Transport. Hak cipta dilindungi.</p>
            <a href="#atas" className="inline-flex min-h-11 items-center gap-2 hover:text-amber-300">
              Kembali ke atas <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
