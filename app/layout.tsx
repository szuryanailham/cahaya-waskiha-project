import type { Metadata } from "next";
import { Suspense } from "react";
import FloatingWhatsApp from "./floating-whatsapp";
import "./globals.css";

export const metadata: Metadata = {
  title: "CW Transport",
  description: "Rental mobil dan wisata di Jogja",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body id="atas" className="min-h-full flex flex-col">
        {children}
        <Suspense>
          <FloatingWhatsApp />
        </Suspense>
      </body>
    </html>
  );
}
