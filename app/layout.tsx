import type { Metadata } from "next";
import { whatsapp } from "./contact";
import "./globals.css";

export const metadata: Metadata = {
  title: "CW Transport",
  description: "Rental mobil dan wisata di Jogja",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const inquiryMessage = encodeURIComponent(
    "Halo Cahaya Waskitha Jogja, saya ingin menanyakan tentang rental mobil dan paket wisata. Apakah bisa dibantu?",
  );

  return (
    <html lang="id" className="h-full antialiased">
      <body id="atas" className="min-h-full flex flex-col">
        {children}
        <a
          href={`${whatsapp}?text=${inquiryMessage}`}
          aria-label="Chat via WhatsApp"
          className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex size-14 items-center justify-center rounded-full border-2 border-white bg-green-700 text-white shadow-lg hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 motion-safe:animate-whatsapp-float motion-safe:hover:animate-none motion-safe:focus-visible:animate-none"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-current">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.4-1.3l-.4-.2-2.4.6.6-2.4-.2-.4A8 8 0 1 1 12 20Zm4.4-6.2c-.2-.1-1.4-.7-1.6-.8-.3-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.3 0-.4.1-.5l.5-.6c.1-.2.1-.4 0-.6l-.7-1.7c-.1-.3-.3-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.8.8-.8 1.8s.8 2.1.9 2.3c.1.2 1.6 2.5 4 3.5.5.3 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1Z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
