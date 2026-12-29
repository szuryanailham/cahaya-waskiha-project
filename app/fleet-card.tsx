import { Check, Clock3, Luggage, Users } from "lucide-react";
import Image from "next/image";
import type { units } from "./units";
import WhatsAppIcon from "./whatsapp-icon";

const benefits = {
  "Grand Avanza / Xenia": {
    headline: "Liburan Keluarga Nyaman dengan Harga Ekonomis",
    description: "Sewa Avanza atau Xenia di Jogja untuk menikmati perjalanan wisata bersama keluarga dengan kendaraan yang praktis dan harga terjangkau.",
    cta: "Armada",
  },
  "Avanza / Xenia FWD": {
    headline: "Perjalanan Praktis untuk Setiap Momen Keluarga",
    description: "Rental Avanza FWD di Jogja menjadi pilihan praktis untuk menjelajahi berbagai destinasi bersama keluarga tanpa repot menyetir sendiri.",
    cta: "Avanza FWD",
  },
  "Innova Reborn": {
    headline: "Kenyamanan Ekstra untuk Liburan Keluarga",
    description: "Nikmati perjalanan wisata yang lebih santai dengan layanan sewa Innova Reborn Jogja, pilihan bagi keluarga yang mengutamakan kenyamanan sepanjang perjalanan.",
  },
  "Innova Zenix": {
    headline: "Jadikan Perjalanan Keluarga Lebih Istimewa",
    description: "Rental Innova Zenix di Jogja menghadirkan pilihan kendaraan modern untuk menemani momen berharga bersama keluarga dengan pengalaman perjalanan yang lebih premium.",
  },
  "Hiace Commuter": {
    headline: "Keluarga Besar, Satu Kendaraan, Banyak Kenangan",
    description: "Dengan layanan sewa Hiace Commuter Jogja, nikmati keseruan perjalanan bersama keluarga besar tanpa harus berpencar menggunakan beberapa kendaraan.",
  },
  "Hiace Premio": {
    headline: "Kenyamanan Premium untuk Perjalanan Bersama",
    description: "Sewa Hiace Premio Jogja untuk menikmati perjalanan bersama keluarga besar atau rombongan dengan pengalaman berkendara yang nyaman dan menyenangkan.",
  },
  "Medium Bus": {
    headline: "Perjalanan Rombongan Lebih Praktis dan Terorganisir",
    description: "Layanan sewa Medium Bus Jogja membantu perjalanan wisata keluarga besar, komunitas, maupun rombongan tanpa perlu mengatur banyak kendaraan.",
  },
  "Big Bus": {
    headline: "Satukan Rombongan, Nikmati Perjalanan Bersama",
    description: "Sewa Big Bus Jogja menjadi solusi transportasi untuk perjalanan rombongan besar agar seluruh peserta dapat menikmati perjalanan bersama dalam satu kendaraan.",
  },
};

type FleetCardProps = {
  unit: (typeof units)[number];
  whatsapp: string;
  onPreview: () => void;
};

export default function FleetCard({ unit, whatsapp, onPreview }: FleetCardProps) {
  const { id, name, image, passengers, luggage, price } = unit;
  const benefit = benefits[name];
  const cta = "cta" in benefit ? benefit.cta : name;
  const message = `Halo Cahaya Waskitha Jogja, apakah ${name} tersedia untuk sewa 12 jam di Jogja? Saya ingin mengecek jadwal dan cara pemesanannya.`;

  return (
    <li id={id} tabIndex={-1} className="scroll-mt-6">
      <article className="flex h-full flex-col rounded-2xl border border-ocean-line bg-white p-4 shadow-md shadow-ocean-ink/5 xl:p-5">
        <button
          type="button"
          onClick={onPreview}
          aria-label={`Perbesar brosur ${name}`}
          aria-haspopup="dialog"
          className="relative aspect-[61/34] w-full cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
        >
          {/* The vehicle occupies the central 61% of each square brochure. */}
          <Image
            src={image}
            alt={`${name} untuk rental mobil di Jogja`}
            width={1080}
            height={1080}
            sizes="(min-width: 1264px) 565px, (min-width: 1024px) 46vw, (min-width: 768px) 74vw, 160vw"
            className="absolute -top-[82%] left-1/2 h-auto w-[164%] max-w-none -translate-x-1/2"
          />
        </button>
        <h3 className="mt-5 text-2xl/7 font-bold tracking-tight">{name}</h3>
        <p className="mt-2 text-base/6 font-semibold text-ocean md:min-h-12">{benefit.headline}</p>
        <p className="mt-2 flex-1 text-sm/6 text-slate-600 md:min-h-24">{benefit.description}</p>
        <ul className="my-4 space-y-2 rounded-xl bg-slate-50 p-3 text-sm [&>li]:flex [&>li]:items-center [&>li]:gap-2.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-ocean">
          <li><Users aria-hidden="true" />Maks. {passengers} penumpang</li>
          <li><Luggage aria-hidden="true" />{luggage.replace(/,? (\d+ kg.*)$/, " ($1)")}</li>
          <li><Clock3 aria-hidden="true" />Durasi sewa 12 jam</li>
        </ul>
        <p className="flex items-center gap-2 text-sm font-medium">
          <Check aria-hidden="true" className="size-4 shrink-0 text-ocean" />
          Termasuk {name.endsWith("Bus") ? "kendaraan" : "mobil"}, sopir, dan BBM
        </p>
        <footer className="mt-auto pt-5">
          <p className="border-t border-ocean-line pt-4 text-sm text-slate-600">
            <span className="mb-1 block text-xs">Harga per kendaraan</span>
            <strong className="text-2xl font-bold tabular-nums text-ocean">{price.replace(" ", "")}</strong> / 12 jam
          </p>
          <a
            href={`${whatsapp}?text=${encodeURIComponent(message)}`}
            className="mt-4 flex min-h-14 items-center justify-center gap-2 rounded-xl bg-ocean px-2 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Cek Ketersediaan {cta}
          </a>
        </footer>
      </article>
    </li>
  );
}
