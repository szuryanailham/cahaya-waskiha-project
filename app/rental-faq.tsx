"use client";

import { useId, useState } from "react";

const questions = [
  {
    question: "Wilayah mana saja yang tercakup dalam tarif paket 12 jam di DIY?",
    answer:
      "Tarif paket 12 jam berlaku di seluruh Daerah Istimewa Yogyakarta (DIY), meliputi Kota Yogyakarta, Sleman, Bantul, Kulon Progo, dan Gunungkidul. Perjalanan ke pantai di Gunungkidul dikenakan tambahan Rp 50.000.",
  },
  {
    question: "Bagaimana tarif sewa untuk perjalanan di luar DIY?",
    answer: "Tarif perjalanan di luar DIY disesuaikan dengan kota tujuan dan jenis armada yang digunakan.",
  },
  {
    question: "Kapan durasi sewa dimulai dan berapa biaya tambahannya?",
    answer:
      "Durasi 12 jam dihitung sejak kendaraan siap di lokasi penjemputan. Jika melebihi 12 jam, biaya tambahan sebesar 10% dari harga sewa per jam berlaku untuk semua armada.",
  },
  {
    question: "Apa saja yang termasuk dalam harga sewa?",
    answer:
      "Tarif paket 12 jam di DIY mencakup kendaraan, sopir, dan BBM. Adapun biaya parkir, tol, retribusi, konsumsi sopir, dan tip sopir ditanggung penyewa di luar tarif sewa.",
  },
  {
    question: "Di mana saja saya bisa dijemput?",
    answer:
      "Penjemputan tersedia sesuai permintaan tanpa biaya tambahan, termasuk di Bandara YIA, Stasiun Tugu, Stasiun Lempuyangan, hotel, atau homestay.",
  },
];

function RentalFaqItem({ question, answer }: (typeof questions)[number]) {
  const [expanded, setExpanded] = useState(false);
  const answerId = useId();

  return (
    <div className="rounded-2xl border border-ocean-line bg-white shadow-sm shadow-ocean-ink/5">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={answerId}
        onClick={() => setExpanded((current) => !current)}
        className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean sm:px-5"
      >
        {question}
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-ocean group-aria-expanded:rotate-180 motion-safe:transition-transform motion-safe:duration-250">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        id={answerId}
        inert={!expanded}
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-250 motion-safe:ease-in-out ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="px-4 pb-4 text-sm/relaxed text-slate-700 sm:px-5 sm:text-base/relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function RentalFaq() {
  return (
    <section id="ketentuan-sewa" aria-labelledby="rental-faq-heading" className="scroll-mt-28 bg-slate-50 px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px] lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12">
        <h2 id="rental-faq-heading" className="mb-6 text-3xl/tight font-bold sm:text-4xl/tight lg:mb-0">
          Tanya Jawab Sewa Mobil
        </h2>
        <div className="space-y-3">
          {questions.map((item) => (
            <RentalFaqItem key={item.question} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
