import type { Metadata } from "next";
import "./globals.css";
import { phone, whatsapp } from "./contact";
import SiteFooter from "./site-footer";

export const metadata: Metadata = {
  title: "CW Transport",
  description: "Rental mobil dan wisata di Jogja",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <SiteFooter whatsapp={whatsapp} phone={phone} />
      </body>
    </html>
  );
}
