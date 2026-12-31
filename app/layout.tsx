import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import FloatingWhatsApp from "./floating-whatsapp";
import "./globals.css";

export const metadata: Metadata = {
  title: "CW Transport",
  description: "Rental mobil dan wisata di Jogja",
  icons: {
    icon: process.env.SITE_FAVICON_URL?.trim() || "/icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body id="atas" className="min-h-full flex flex-col">
        {children}
        <Suspense>
          <FloatingWhatsApp />
        </Suspense>
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag() { window.dataLayer.push(arguments); }
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KSVLSHR9"
          strategy="afterInteractive"
          async
        />
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="73iLZzefQlA04kjUkd8cJw"
          strategy="afterInteractive"
          async
        />
      </body>
    </html>
  );
}
