import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "./site-footer";
import AboutSection from "./about-section";
import AdvantagesSection from "./advantages-section";
import HeroSlider from "./hero-slider";
import ToursSection from "./tours-section";
import RentalFaq from "./rental-faq";
import UnitsSection from "./units-section";
import { whatsapp, whatsappInquiry } from "./contact";
import Navbar from "./navbar";

import { canonicalAlternates } from "./seo";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/"),
  title: "Rental Mobil & Paket Wisata | Cahaya Waskitha Jogja",
  description:
    "Cahaya Waskitha Jogja menyediakan rental mobil dan paket wisata di Jogja. Lihat pilihan armada dan rute wisata, lalu pesan via WhatsApp.",
};

export default function Home() {
  return (
    <>
      <Navbar activePage="home" />
      <main>
        <HeroSlider whatsapp={whatsappInquiry("rental")} />
        <section aria-labelledby="home-heading" className="bg-white px-5 py-8 text-center sm:px-8 lg:py-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
            <h1 id="home-heading" className="text-3xl/tight font-bold text-balance text-black sm:text-4xl/tight">
              Rental Mobil dan Paket Wisata <span className="text-ocean">di Jogja</span>
            </h1>
            <Link
              href="/rental-mobil-jogja"
              className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-amber-300 px-6 py-3 text-sm font-bold text-ocean-ink hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean"
            >
              Lihat Armada
            </Link>
          </div>
        </section>
        <AboutSection />
        <AdvantagesSection />
        <UnitsSection whatsapp={whatsapp} />
        <RentalFaq />
        <ToursSection whatsapp={whatsapp} showCatalogLink />
      </main>
      <SiteFooter />
    </>
  );
}
