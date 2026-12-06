This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Favicon

Favicon default menggunakan `public/icon.png`. Untuk menggantinya, set
`SITE_FAVICON_URL` di `.env.local` atau environment produksi sebelum build.
Gunakan path dari root seperti `/favicon-baru.png` untuk file di `public/`,
atau URL HTTPS lengkap.

## Indeks pencarian Google, ChatGPT, dan Claude

Domain default untuk URL canonical serta sitemap adalah
`https://www.cahayawaskithajogja.com`. Jika domain utama berubah, atur
`SITE_URL` pada environment produksi sebelum build.

Setelah deploy, periksa `/robots.txt` dan `/sitemap.xml` pada domain tersebut.
Sitemap memuat halaman publik dan artikel blog. Kirim `sitemap.xml` melalui
menu Sitemaps di Google Search Console setelah memverifikasi properti situs.
Gunakan Inspeksi URL untuk menguji halaman `/rental-mobil-jogja` dan meminta
pengindeksan. Periksa juga pengaturan Search generative AI untuk AI Overviews
dan AI Mode di Google Search Console.

`robots.txt` mengizinkan `OAI-SearchBot` untuk ChatGPT Search,
`Claude-SearchBot` dan `Claude-User` untuk Claude, serta `Googlebot` untuk
Google Search. `Google-Extended` diizinkan untuk penggunaan konten pada
produk AI Google yang tercakup, termasuk grounding Gemini dan pelatihan model.
Periksa juga apakah hosting atau CDN mengembalikan HTTP 200 untuk halaman
publik tanpa login atau tantangan bot. Akses perayapan dan pengiriman sitemap
membantu penemuan halaman. Pengindeksan dan pengutipan ditentukan oleh masing-masing layanan.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
