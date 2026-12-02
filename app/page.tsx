import SiteFooter from "./site-footer";
import AboutSection from "./about-section";
import AdvantagesSection from "./advantages-section";
import HeroSlider from "./hero-slider";
import ToursSection from "./tours-section";
import UnitsSection from "./units-section";
import { whatsapp } from "./contact";
import Navbar from "./navbar";

export default function Home() {
  return (
    <>
      <Navbar activePage="home" />
      <main>
        <HeroSlider whatsapp={whatsapp} />
        <AboutSection whatsapp={whatsapp} />
        <AdvantagesSection />
        <UnitsSection whatsapp={whatsapp} />
        <ToursSection whatsapp={whatsapp} />
      </main>
      <SiteFooter />
    </>
  );
}
