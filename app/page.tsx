import Image from "next/image";
import Link from "next/link";
import AboutSection from "./about-section";
import ContactBar from "./contact-bar";
import HeroSlider from "./hero-slider";
import UnitsSection from "./units-section";

const whatsapp = "https://wa.me/628562711149";

function LeftMenu() {
  return (
    <>
      <Link href="/" aria-current="page" className="text-ocean desktop-nav:grid desktop-nav:min-h-[82px] desktop-nav:items-center desktop-nav:inset-shadow-[0_-3px_var(--color-ocean)]">Home</Link>
      <a href="#unit-armada" className="hover:text-ocean desktop-nav:grid desktop-nav:min-h-[82px] desktop-nav:items-center">Rental Mobil Jogja</a>
      <span>Paket Wisata Jogja</span>
    </>
  );
}

function RightMenu() {
  return (
    <>
      <a href="#tentang-kami" className="hover:text-ocean desktop-nav:grid desktop-nav:min-h-[82px] desktop-nav:items-center">Tentang Kami</a>
      <span>Blog</span>
      <a href={whatsapp} className="hover:text-ocean desktop-nav:grid desktop-nav:min-h-[82px] desktop-nav:items-center">Kontak Kami</a>
    </>
  );
}

function BookingLink() {
  return (
    <a
      className="mt-2 justify-self-start rounded-full border-2 border-ocean px-4 py-2.5 text-sm font-bold whitespace-nowrap text-ocean hover:bg-ocean hover:text-white desktop-nav:absolute desktop-nav:right-8 desktop-nav:mt-0"
      href={whatsapp}
    >
      Pesan Sekarang
    </a>
  );
}

function Navbar() {
  return (
    <header className="border-b border-ocean-line bg-white text-ocean-ink">
      <ContactBar whatsapp={whatsapp} />
      <nav className="relative mx-auto hidden max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-[clamp(24px,3vw,56px)] px-8 desktop-nav:grid" aria-label="Navigasi utama">
        <div className="flex items-center justify-end gap-[clamp(16px,1.75vw,28px)] text-[15px] font-semibold whitespace-nowrap"><LeftMenu /></div>
        <Link className="block" href="/" aria-label="CW Transport, Home">
          <Image src="/logo.png" alt="CW Transport" width={124} height={58} />
        </Link>
        <div className="flex items-center gap-[clamp(16px,1.75vw,28px)] text-[15px] font-semibold whitespace-nowrap"><RightMenu /></div>
        <BookingLink />
      </nav>
      <nav className="relative desktop-nav:hidden" aria-label="Navigasi utama">
        <Link className="absolute top-0 left-4 flex h-[60px] items-center" href="/" aria-label="CW Transport, Home">
          <Image src="/logo.png" alt="CW Transport" width={84} height={39} />
        </Link>
        <details>
          <summary
            aria-label="Menu navigasi"
            className="mr-4 ml-auto grid h-[60px] w-12 cursor-pointer list-none place-items-center text-ocean [&::-webkit-details-marker]:hidden"
          >
            <span className="h-0.5 w-6 bg-current shadow-[0_-7px_currentColor,0_7px_currentColor]" aria-hidden="true" />
          </summary>
          <div className="grid gap-1 border-t border-ocean-line px-5 pt-3 pb-5 font-semibold [&>:not(:last-child)]:py-2.5">
            <LeftMenu />
            <RightMenu />
            <BookingLink />
          </div>
        </details>
      </nav>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSlider whatsapp={whatsapp} />
        <AboutSection whatsapp={whatsapp} />
        <UnitsSection whatsapp={whatsapp} />
      </main>
    </>
  );
}
