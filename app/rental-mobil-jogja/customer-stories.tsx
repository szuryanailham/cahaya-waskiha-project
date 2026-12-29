import Image from "next/image";
import { whatsappInquiry } from "../contact";
import WhatsAppIcon from "../whatsapp-icon";
import StoryCarousel from "./story-carousel";

const stories = [
  {
    image: "/testimony/testimony-1.webp",
    alt: "Rombongan duduk bersama di dekat tenda dan jip dengan latar pegunungan",
    category: "Perjalanan Rombongan",
    title: "Kebersamaan Tanpa Batas, Kenangan yang Tak Terlupakan",
    paragraphs: [
      "Di tengah kesibukan sehari-hari, perjalanan bersama rekan kerja menjadi kesempatan untuk melepas penat dan mempererat kebersamaan. Rombongan FKUP UAD menikmati momen seperti ini saat berwisata bersama di kawasan Gunung Bromo.",
      "Cahaya Waskitha Jogja hadir sebagai teman perjalanan untuk membantu kebutuhan transportasi rombongan, baik di dalam maupun luar kota Jogja.",
    ],
    illustration: false,
  },
  {
    image: "/testimony/testimony-2.webp",
    alt: "Keluarga berpiknik di bawah kanopi putih di tengah sawah",
    category: "Family Trip",
    title: "Lebih Banyak Waktu untuk Mereka yang Anda Sayangi",
    paragraphs: [
      "Liburan bersama keluarga bukan sekadar mengunjungi tempat wisata, tetapi tentang menikmati waktu berharga bersama orang-orang tersayang.",
      "Seperti cerita keluarga Bapak Andi dari Jakarta Selatan yang menjelajahi Jogja bersama sopir. Sepanjang perjalanan, mereka bisa mengobrol dan berbagi tawa tanpa perlu repot menyetir sendiri.",
    ],
    illustration: true,
  },
  {
    image: "/testimony/testimony-3.webp",
    alt: "Keluarga besar berpose di jalur pejalan kaki dengan latar perbukitan",
    category: "Big Family Trip",
    title: "Satu Perjalanan, Banyak Cerita Bersama Keluarga",
    paragraphs: [
      "Liburan bersama keluarga besar tentu menjadi lebih menyenangkan ketika semua dapat menikmati perjalanan bersama. Namun, menentukan kendaraan yang sesuai terkadang menjadi tantangan tersendiri.",
      "Begitu pula dengan keluarga Ibu Susan dari Surabaya saat merencanakan liburan ke Jogja. Dari berbagai pilihan armada Cahaya Waskitha Jogja, mereka bisa memilih kendaraan yang cukup luas untuk seluruh anggota keluarga dan barang bawaan mereka.",
    ],
    illustration: true,
  },
  {
    image: "/testimony/testimony-4.webp",
    alt: "Dua orang di samping mobil hitam di depan air mancur bertuliskan Prambanan",
    category: "Business Trip",
    title: "Menikmati Prambanan di Sela Perjalanan Dinas",
    paragraphs: [
      "Perjalanan dinas yang mendadak terkadang membuat kesulitan menentukan transportasi yang sesuai dengan jadwal kerja. Cahaya Waskitha Jogja hadir sebagai teman perjalanan untuk membantu kebutuhan transportasi Anda.",
      "Seperti cerita perjalanan Bapak Arief dari Semarang. Di sela agenda kunjungan kerja di Yogyakarta untuk menghadiri acara peresmian",
      "Dengan layanan rental mobil bersama sopir, penjemputan dari Stasiun Tugu hingga perjalanan menuju Prambanan dapat disesuaikan dengan jadwal kedatangan",
    ],
    illustration: true,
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
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm font-bold text-ocean">{story.category}</p>
                <h3 className="mt-2 text-xl/tight font-bold text-balance">{story.title}</h3>
                {story.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-base/relaxed text-slate-600">{paragraph}</p>
                ))}
                {story.illustration && (
                  <small className="mt-auto pt-5 text-sm text-slate-600 italic">Ilustrasi Perjalanan</small>
                )}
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
