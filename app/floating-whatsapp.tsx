"use client";

import { usePathname } from "next/navigation";
import { whatsappInquiry } from "./contact";
import WhatsAppIcon from "./whatsapp-icon";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const service = pathname === "/rental-mobil-jogja" ? "rental" : (pathname === "/paket-wisata-jogja" || pathname.startsWith("/paket-wisata-jogja/")) ? "tours" : "general";

  return (
    <a
      href={whatsappInquiry(service)}
      aria-label="Chat via WhatsApp"
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex size-14 items-center justify-center rounded-full border-2 border-white bg-green-700 text-white shadow-lg hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 motion-safe:animate-whatsapp-float motion-safe:hover:animate-none motion-safe:focus-visible:animate-none"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
