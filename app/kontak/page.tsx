import SiteFooter from "../site-footer";
import type { Metadata } from "next";
import { mapsUrl, phone, whatsappInquiry } from "../contact";
import Navbar from "../navbar";

import { canonicalAlternates } from "../seo";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/kontak"),
  title: "Kontak Cahaya Waskitha Jogja | Pesan via WhatsApp",
  description:
    "Hubungi Cahaya Waskitha Jogja untuk menanyakan ketersediaan armada, tarif rental mobil dengan sopir, atau pilihan paket wisata Jogja.",
};

// Pin dari tautan Google Maps CW Transport.
const mapEmbedUrl = "https://maps.google.com/maps?q=-7.9072685%2C110.4044815&z=17&output=embed";

const contactLinks = [
  { label: "Telepon", text: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}`, icon: "M4 3h4l2 5-3 2a14 14 0 0 0 7 7l2-3 5 2v4a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1Z" },
  { label: "WhatsApp", text: "Chat via WhatsApp", href: whatsappInquiry(), icon: "M4 16a8 8 0 1 1 4 4l-5 1 1-5Zm5-7h6m-6 4h4" },
  { label: "Alamat", text: "Lihat lokasi CW Transport di Google Maps", href: mapsUrl, icon: "M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z" },
];

export default function ContactPage() {
  return (
    <>
      <Navbar activePage="contact" />
      <main>
        <section aria-labelledby="contact-heading" className="relative isolate overflow-hidden rounded-b-3xl bg-ocean-ink px-5 pt-16 pb-10 text-white sm:px-8 md:pt-28 lg:pt-40 lg:pb-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,43,64,0.96),rgba(7,87,125,0.78)),url('/background-image.png')] bg-cover bg-center" />
          <div className="mx-auto grid max-w-[1200px] items-end gap-6 md:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-amber-300 uppercase">
                <span aria-hidden="true" className="h-0.5 w-5 bg-current" />
                Kontak Kami
              </p>
              <h1 id="contact-heading" className="mt-4 text-3xl/tight font-bold sm:text-4xl/tight lg:text-5xl/tight">
                Kontak Cahaya Waskitha Jogja
              </h1>
            </div>
            <p className="border-l-2 border-amber-300 pl-4 text-base/relaxed text-ocean-line sm:pl-5">
              Butuh mobil, Hiace, bus, atau paket wisata Jogja? Ceritakan rencana perjalananmu dan kami akan membantu memilih layanan yang sesuai.
            </p>
          </div>
        </section>

        <section aria-labelledby="contact-details-heading" className="bg-slate-50 px-5 py-12 sm:px-8 lg:py-16">
          <div className="mx-auto grid max-w-[1200px] overflow-hidden rounded-3xl border border-ocean-line bg-white shadow-lg shadow-ocean-ink/10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="bg-linear-to-br from-ocean-ink to-ocean p-6 text-white sm:p-8 lg:p-10">
              <h2 id="contact-details-heading" className="text-2xl font-bold sm:text-3xl">Informasi Kontak</h2>
              <p className="mt-3 text-sm/relaxed text-ocean-line sm:text-base/relaxed">
                Hubungi kami untuk menanyakan ketersediaan armada atau memesan perjalanan.
              </p>
              <dl className="mt-7 space-y-5">
                {contactLinks.map(({ label, text, href, icon }) => (
                  <div key={label} className="grid grid-cols-[auto_1fr] gap-x-3">
                    <span aria-hidden="true" className="row-span-2 grid size-10 place-items-center rounded-xl bg-white/10 text-amber-300">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                        <path d={icon} />
                      </svg>
                    </span>
                    <dt className="text-xs font-semibold tracking-wide text-amber-300 uppercase">{label}</dt>
                    <dd>
                      <a href={href} className="inline-block py-1 text-sm font-semibold hover:underline sm:text-base">{text}</a>
                    </dd>
                  </div>
                ))}
              </dl>
              <a href={whatsappInquiry()} className="mt-7 flex min-h-12 items-center justify-center rounded-xl bg-amber-300 px-5 text-center text-sm font-bold text-ocean-ink hover:bg-amber-200">
                Chat via WhatsApp
              </a>
            </div>

            <div className="flex min-h-[360px] flex-col bg-ocean-line md:min-h-[460px]">
              <iframe
                title="Peta lokasi CW Transport Jogja"
                src={mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                className="w-full flex-1 border-0"
              />
              <div className="border-t border-ocean-line bg-white px-4 py-2 text-right">
                <a href={mapsUrl} className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-ocean hover:underline">
                  Buka di Google Maps <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
