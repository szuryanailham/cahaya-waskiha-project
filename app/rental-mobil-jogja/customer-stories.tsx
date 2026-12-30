import Image from "next/image";
import kartoFamily from "../../public/testimony/testimony-2.webp";
import { whatsappInquiry } from "../contact";
import WhatsAppIcon from "../whatsapp-icon";
import StoryCarousel from "./story-carousel";

const stories = [
  {
    image: "/testimony/testimony-1.webp",
    alt: "Rombongan duduk bersama di dekat tenda dan jip dengan latar pegunungan",
    category: "FKUP UAD",
    title: "Kebersamaan Tanpa Batas, Kenangan yang Tak Terlupakan",
    paragraphs: [
      "Di tengah kesibukan sehari-hari, perjalanan bersama rekan kerja menjadi kesempatan untuk melepas penat dan mempererat kebersamaan. Rombongan FKUP UAD menikmati momen seperti ini saat berwisata bersama di kawasan Gunung Bromo.",
      "Cahaya Waskitha Jogja hadir sebagai teman perjalanan untuk membantu kebutuhan transportasi rombongan, baik di dalam maupun luar kota Jogja.",
    ],
  },
  {
    image: kartoFamily.src,
    alt: "Karto Family berfoto bersama di depan tebing bertuliskan On The Rock di Gunungkidul",
    imagePosition: "50% 72%",
    category: "Karto Family — Family Trip",
    title: "Menjelajahi Keindahan Gunungkidul Bersama Keluarga",
    paragraphs: [
      "Liburan ke Gunungkidul kini tak perlu repot memikirkan transportasi. Cahaya Waskitha Jogja siap menemani perjalanan Anda dengan layanan rental mobil bersama sopir.",
      "Seperti perjalanan Karto Family saat menikmati liburan satu hari di Gunungkidul. Dengan armada Toyota Hiace Premio dari Cahaya Waskitha Jogja, mereka dapat menikmati perjalanan dengan lebih nyaman, tanpa lelah menyetir, dan lebih fokus menciptakan kenangan indah bersama keluarga.",
    ],
  },
  {
    image: "/testimony/testimony-3.webp",
    alt: "Keluarga besar berpose di jalur pejalan kaki dengan latar perbukitan",
    category: "Big Family Trip",
    isIllustration: true,
    title: "Satu Perjalanan, Banyak Cerita Bersama Keluarga",
    paragraphs: [
      "Liburan bersama keluarga besar tentu menjadi lebih menyenangkan ketika semua dapat menikmati perjalanan bersama. Namun, menentukan kendaraan yang sesuai terkadang menjadi tantangan tersendiri.",
      "Begitu pula dengan keluarga Ibu Susan dari Surabaya saat merencanakan liburan ke Jogja. Dari berbagai pilihan armada Cahaya Waskitha Jogja, mereka bisa memilih kendaraan yang cukup luas untuk seluruh anggota keluarga dan barang bawaan mereka.",
    ],
  },
  {
    image: "/testimony/testimony-4.webp",
    alt: "Dua orang di samping mobil hitam di depan air mancur bertuliskan Prambanan",
    category: "Business Trip",
    isIllustration: true,
    title: "Perjalanan Dinas Bapak Arief dari Stasiun Tugu",
    paragraphs: [
      "Perjalanan dinas mendadak ke Jogja tak perlu membuat Anda repot mencari transportasi. Seperti cerita perjalanan Bapak Arief dari Semarang, layanan rental mobil bersama Cahaya Waskitha Jogja membantu mengatur penjemputan di Stasiun Tugu sesuai jadwal kedatangan kereta, sehingga perjalanan menuju lokasi acara menjadi lebih praktis dan nyaman.",
    ],
  },
];

export default function CustomerStories() {
  return (
    <section aria-labelledby="stories-heading" className="bg-slate-50 px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px]">
        <StoryCarousel
          header={
            <header className="max-w-3xl">
              <p className="text-sm font-bold tracking-wider text-ocean">CERITA DI BALIK SETIAP PERJALANAN</p>
              <h2 id="stories-heading" className="mt-3 text-3xl/tight font-bold text-balance lg:text-4xl/tight">
                Setiap Perjalanan Punya Cerita, Setiap Kebersamaan Punya Makna
              </h2>
              <p className="mt-4 text-base/relaxed text-slate-600">
                Dari liburan keluarga hingga perjalanan rombongan, Cahaya Waskitha Jogja hadir sebagai teman perjalanan untuk membantu Anda menikmati setiap momen kebersamaan.
              </p>
            </header>
          }
        >
          {stories.map((story) => (
            <article key={story.image} className="flex snap-start flex-col overflow-hidden rounded-2xl border border-ocean-line bg-white">
              <div className="relative aspect-[16/10]">
                <Image
                  src={story.image}
                  alt={story.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1264px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 90vw"
                  style={{ objectPosition: story.imagePosition }}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-ocean">{story.category}</p>
                  {story.isIllustration && (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
                      Cerita ilustrasi
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-xl/tight font-bold text-balance">{story.title}</h3>
                {story.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-base/relaxed text-slate-600">{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </StoryCarousel>
        <div className="mx-auto mt-8 max-w-2xl text-center">
          <h3 className="text-2xl/tight font-bold text-balance">Siap Menciptakan Cerita Perjalanan Anda Sendiri?</h3>
          <p className="mt-3 text-base/relaxed text-slate-600">
            Biarkan Cahaya Waskitha Jogja membantu kebutuhan transportasi Anda, sementara Anda menikmati setiap momen bersama orang-orang tersayang.
          </p>
          <a href={whatsappInquiry("rental")} className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ocean px-5 py-3 text-sm font-bold text-white hover:bg-ocean-ink">
            <WhatsAppIcon className="size-5 shrink-0" />
            Rencanakan Perjalanan Anda
          </a>
        </div>
      </div>
    </section>
  );
}
