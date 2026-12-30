import BackToTop from "./back-to-top";
import CoreOffer from "./core-offer";
import CustomerStories from "./customer-stories";
import CustomerReviews from "./customer-reviews";
import BookingProcess from "./booking-process";
import TravelGallery from "./travel-gallery";
import RentalTerms from "./rental-terms";
import WhyChooseUs from "./why-choose-us";
import Image from "next/image";
import WhatsAppIcon from "../whatsapp-icon";
import SiteFooter from "../site-footer";
import type { Metadata } from "next";
import { whatsapp, whatsappInquiry } from "../contact";
import Navbar from "../navbar";
import RentalFaq from "../rental-faq";
import UnitsSection from "../units-section";

import { canonicalAlternates } from "../seo";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/rental-mobil-jogja"),
  title: "Rental Mobil Jogja dengan Sopir | Cahaya Waskitha Jogja",
  description:
    "Sewa mobil di Jogja dengan sopir dan BBM untuk paket 12 jam di wilayah DIY. Lihat pilihan armada dan tarif Cahaya Waskitha Jogja, lalu cek ketersediaan via WhatsApp.",
};

export default function RentalMobilJogja() {
  return (
    <>
      <Navbar activePage="rental" />
      <main id="rental-top" tabIndex={-1}>
        <section
          aria-labelledby="rental-heading"
          className="relative isolate overflow-hidden rounded-b-3xl bg-ocean-ink text-white"
        >
          <div className="relative aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:left-[16%] lg:aspect-auto">
            <Image
              src="/rental-mobil-poster.webp"
              alt="Keluarga di samping mobil putih dengan latar Tugu Yogyakarta"
              fill
              sizes="(min-width: 1024px) 84vw, 100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover object-left"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ocean-ink to-transparent to-25% lg:bg-linear-to-r lg:via-ocean-ink/90 lg:via-30% lg:to-60%" />
          </div>
          <div className="mx-auto max-w-[1264px] px-5 pt-4 pb-9 sm:px-8 lg:py-14">
            <div className="max-w-xl lg:w-[47%]">
              <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-amber-300 sm:text-sm">
                <span aria-hidden="true" className="h-0.5 w-5 bg-current" />
                TEMAN PERJALANAN ANDA DI JOGJA
              </p>
              <h1
                id="rental-heading"
                className="mt-4 text-3xl/tight font-bold tracking-tight text-balance sm:text-4xl/tight xl:text-5xl/[1.12]"
              >
                Rental Mobil Jogja dengan Sopir, Temani Setiap Momen Liburan Anda di Jogja
              </h1>
              <p className="mt-4 max-w-lg text-base/relaxed text-ocean-line">
                Nikmati setiap momen liburan bersama keluarga tanpa repot menyetir dan memikirkan transportasi. Cahaya Waskitha Jogja siap menemani perjalanan Anda dengan layanan rental mobil Jogja dengan sopir dalam paket 12 jam, sudah termasuk kendaraan, sopir, dan BBM.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-semibold sm:text-base">
                {[
                  "Harga mulai Rp550.000/12 jam",
                  "Pilihan armada sesuai kebutuhan",
                  "Penjemputan sesuai permintaan",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <span aria-hidden="true" className="text-amber-300">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 text-center text-sm sm:flex-row sm:flex-wrap">
                <a
                  href={whatsappInquiry("rental")}
                  aria-label="Cek Ketersediaan Armada via WhatsApp"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-3 font-bold text-ocean-ink hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <WhatsAppIcon className="size-5" />
                  Cek Ketersediaan Armada
                </a>
                <a
                  href="#unit-armada"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/60 px-4 py-3 font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Lihat Armada &amp; Harga <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section
          aria-labelledby="family-trip-heading"
          className="bg-white px-5 py-12 text-ocean-ink sm:px-8 lg:py-18"
        >
          <div className="mx-auto grid max-w-2xl items-center gap-8 lg:max-w-[1200px] lg:grid-cols-[0.9fr_1fr] lg:gap-12 xl:gap-16">
            <div className="relative aspect-video overflow-hidden rounded-3xl lg:aspect-square">
              <Image
                src="/rental-mobil-poster-2.webp"
                alt="Keluarga berfoto bersama dengan latar Candi Prambanan"
                fill
                sizes="(min-width: 1280px) 960px, (min-width: 1024px) 78vw, (min-width: 736px) 672px, 100vw"
                loading="lazy"
                className="object-cover object-right"
              />
            </div>
            <div>
              <p className="flex items-center gap-3 text-xs font-bold tracking-widest text-ocean">
                <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-amber-400" />
                LIBURAN SEHARUSNYA MENJADI MOMEN BAHAGIA
              </p>
              <h2
                id="family-trip-heading"
                className="mt-4 text-3xl/tight font-bold tracking-tight text-balance lg:text-4xl/tight"
              >
                Nikmati Kebersamaan, Tanpa Repot Memikirkan Perjalanan
              </h2>
              <div className="mt-6 space-y-5 text-base/relaxed text-slate-600">
                <p>
                  Yogyakarta selalu punya alasan untuk dirindukan. Kekayaan budaya, kuliner khas, dan beragam destinasi wisata menjadikan kota istimewa ini tempat yang menyenangkan untuk menciptakan kenangan bersama keluarga.
                </p>
                <p>
                  Namun, di balik antusiasme liburan, sering kali muncul berbagai kekhawatiran. Mulai dari memilih transportasi yang terpercaya, menentukan kendaraan yang nyaman untuk keluarga, hingga merencanakan rute perjalanan. Liburan yang seharusnya menyenangkan justru bisa berakhir melelahkan.
                </p>
                <p>
                  Itulah mengapa{" "}
                  <strong className="text-ocean">
                    Cahaya Waskitha Jogja hadir sebagai teman perjalanan Anda.
                  </strong>{" "}
                  Dengan layanan rental mobil lengkap bersama sopir dan BBM, Anda dapat lebih fokus menikmati perjalanan dan menciptakan momen berharga bersama keluarga.
                </p>
                <p className="border-l-2 border-amber-400 pl-4 font-semibold text-ocean-ink">
                  Biarkan kami membantu perjalanan Anda, sementara Anda menikmati setiap momen kebersamaan.
                </p>
              </div>
            </div>
          </div>
        </section>
        <CoreOffer />
        <UnitsSection whatsapp={whatsapp} catalog />
        <RentalTerms />
        <WhyChooseUs />
        <CustomerStories />
        <CustomerReviews />
        <TravelGallery />
        <BookingProcess />
        <RentalFaq />
      </main>
      <SiteFooter service="rental" />
      <BackToTop />
    </>
  );
}
