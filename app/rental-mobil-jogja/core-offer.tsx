import { ArrowDown, CarFront, Clock, Contact, Fuel } from "lucide-react";

const features = [
  {
    icon: CarFront,
    title: "Kendaraan Nyaman",
    description: "Pilih armada yang sesuai dengan kebutuhan perjalanan keluarga Anda.",
  },
  {
    icon: Contact,
    title: "Termasuk Sopir",
    description: "Duduk santai dan nikmati perjalanan tanpa harus menyetir sendiri.",
  },
  {
    icon: Fuel,
    title: "Termasuk BBM",
    description: "Biaya BBM sudah termasuk sesuai cakupan paket perjalanan.",
  },
  {
    icon: Clock,
    title: "Durasi 12 Jam",
    description: "Jelajahi berbagai destinasi pilihan bersama keluarga dengan waktu yang fleksibel.",
  },
];

function FeatureCard({ icon: Icon, title, description }: (typeof features)[number]) {
  return (
    <li className="rounded-2xl border border-ocean-line bg-white p-6">
      <Icon aria-hidden="true" size={32} strokeWidth={1.75} className="text-ocean" />
      <h3 className="mt-5 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-base/relaxed text-slate-600">{description}</p>
    </li>
  );
}

export default function CoreOffer() {
  return (
    <section
      aria-labelledby="offer-heading"
      className="bg-ocean-line/40 px-5 py-12 text-ocean-ink sm:px-8 lg:py-18"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-ocean">
            SATU PAKET, PERJALANAN LEBIH PRAKTIS
          </p>
          <h2 id="offer-heading" className="mt-4 text-3xl/tight font-bold tracking-tight text-balance lg:text-4xl/tight">
            Nikmati Jogja Selama 12 Jam, Tanpa Repot Menyetir
          </h2>
          <p className="mt-4 text-base/relaxed text-pretty text-slate-600">
            Nikmati perjalanan bersama keluarga dengan paket rental yang sudah termasuk mobil, sopir, dan BBM untuk perjalanan di wilayah DIY.
          </p>
        </header>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-5 rounded-2xl bg-ocean-ink p-6 text-center text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-left">
          <p>
            <span className="mb-1 block text-sm font-medium text-ocean-line">Harga mulai dari</span>
            <strong className="text-3xl font-bold tracking-tight sm:text-4xl">Rp550.000</strong>{" "}
            <span className="whitespace-nowrap">/ 12 jam</span>
          </p>
          <a
            href="#unit-armada"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-ocean-ink hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Pilih Armada Anda
            <ArrowDown aria-hidden="true" size={18} />
          </a>
        </div>
        <p className="mt-4 text-center text-sm/relaxed text-slate-600">
          Harga belum termasuk biaya parkir, tol, retribusi, konsumsi sopir, dan tip sopir.
        </p>
      </div>
    </section>
  );
}
