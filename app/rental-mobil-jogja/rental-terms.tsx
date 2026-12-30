import { CheckCircle, Clock, Info, MapPin, MapPinned, Route, Timer, Waves } from "lucide-react";
import { whatsapp } from "../contact";
import WhatsAppIcon from "../whatsapp-icon";
import BookingPolicy from "./booking-policy";

const packages = [
  {
    title: "Sudah Termasuk",
    icon: CheckCircle,
    color: "text-emerald-700",
    items: [
      "Armada sesuai pilihan",
      "Layanan sopir",
      "Bahan bakar (BBM)",
      "Durasi rental 12 jam",
      "Penjemputan sesuai ketentuan",
    ],
  },
  {
    title: "Belum Termasuk",
    icon: Info,
    color: "text-slate-500",
    items: ["Biaya parkir", "Biaya tol", "Biaya retribusi", "Konsumsi sopir", "Tip sopir"],
  },
];

const terms = [
  {
    icon: Clock,
    title: "Durasi Rental",
    description: <>Paket rental berlaku selama <strong>12 jam</strong> sejak kendaraan siap di lokasi penjemputan.</>,
  },
  {
    icon: MapPin,
    title: "Cakupan Wilayah",
    description: "Berlaku untuk perjalanan di Kota Yogyakarta, Sleman, Bantul, Kulon Progo, dan Gunungkidul.",
  },
  {
    icon: Waves,
    title: "Wisata Pantai Gunungkidul",
    description: <>Perjalanan menuju kawasan pantai Gunungkidul dikenakan tambahan biaya <strong>Rp50.000</strong>.</>,
  },
  {
    icon: Timer,
    title: "Biaya Overtime",
    description: "Penggunaan kendaraan melebihi durasi 12 jam dikenakan biaya tambahan sesuai ketentuan rental. Hubungi admin untuk mengetahui tarif lembur.",
  },
  {
    icon: Route,
    title: "Perjalanan Luar Kota",
    description: "Tarif perjalanan di luar DIY disesuaikan dengan kota tujuan dan jenis armada yang digunakan.",
  },
  {
    icon: MapPinned,
    title: "Lokasi Penjemputan",
    description: "Tersedia penjemputan di Bandara YIA, Stasiun Tugu, Stasiun Lempuyangan, hotel, dan homestay sesuai kesepakatan.",
  },
];

const inquiry = "Halo Cahaya Waskitha Jogja, saya ingin berkonsultasi mengenai estimasi biaya rental mobil untuk perjalanan saya.";

export default function RentalTerms() {
  return (
    <section aria-labelledby="rental-terms-heading" className="border-b border-ocean-line bg-white px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px]">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-wider text-ocean">TRANSPARANSI LAYANAN</p>
          <h2 id="rental-terms-heading" className="mt-3 text-3xl/tight font-bold text-balance lg:text-4xl/tight">
            Ketahui Biayanya, Nikmati Perjalanannya
          </h2>
          <p className="mt-4 text-base/relaxed text-pretty text-slate-600">
            Kami memahami bahwa kepastian biaya merupakan bagian penting dalam merencanakan liburan keluarga. Cahaya Waskitha Jogja memberikan informasi fasilitas dan ketentuan rental agar Anda dapat mempersiapkan perjalanan dengan lebih tenang.
          </p>
        </header>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {packages.map(({ title, icon: Icon, color, items }) => (
            <div key={title} className="rounded-2xl border border-ocean-line p-5 shadow-sm sm:p-7">
              <h3 className="border-b border-ocean-line pb-4 text-xl font-bold">{title}</h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-700">
                    <Icon aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${color}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ol role="list" className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {terms.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="rounded-2xl border border-ocean-line bg-slate-50 p-5 sm:p-6">
              <div aria-hidden="true" className="flex items-center justify-between text-ocean">
                <Icon className="size-6" />
                <span className="text-sm font-bold tracking-wider tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-4 text-xl/tight font-bold">{title}</h3>
              <p className="mt-2 text-base/relaxed text-slate-600">{description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-center gap-6 rounded-2xl bg-sky-50 p-6 text-center sm:p-8 lg:flex-row lg:justify-between lg:text-left">
          <div className="max-w-2xl">
            <h3 className="text-2xl/tight font-bold text-balance">Masih Bingung Memperkirakan Biaya Perjalanan Anda?</h3>
            <p className="mt-3 text-base/relaxed text-slate-600">
              Diskusikan rencana perjalanan bersama tim Cahaya Waskitha Jogja untuk mengetahui estimasi biaya rental sesuai kebutuhan Anda.
            </p>
          </div>
          <a
            href={`${whatsapp}?text=${encodeURIComponent(inquiry)}`}
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-ocean px-5 py-3 text-center text-sm font-bold text-white hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean sm:w-auto"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Konsultasikan Biaya Perjalanan
          </a>
        </div>
        <BookingPolicy />
      </div>
    </section>
  );
}
