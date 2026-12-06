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
      "Tarif paket 12 jam di DIY mencakup kendaraan, sopir, dan BBM. Biaya parkir, tol, retribusi, konsumsi sopir, dan tip sopir ditanggung penyewa di luar tarif sewa.",
  },
  {
    question: "Di mana saja saya bisa dijemput?",
    answer:
      "Penjemputan tersedia sesuai permintaan tanpa biaya tambahan, termasuk di Bandara YIA, Stasiun Tugu, Stasiun Lempuyangan, hotel, atau homestay.",
  },
];

export default function RentalFaq() {
  return (
    <section id="ketentuan-sewa" aria-labelledby="rental-faq-heading" className="scroll-mt-28 bg-slate-50 px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px] lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12">
        <h2 id="rental-faq-heading" className="mb-6 text-3xl/tight font-bold sm:text-4xl/tight lg:mb-0">
          Tanya Jawab Sewa Mobil
        </h2>
        <div className="space-y-3">
          {questions.map(({ question, answer }) => (
            <details key={question} className="rental-faq-item group rounded-2xl border border-ocean-line bg-white shadow-sm shadow-ocean-ink/5">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean sm:px-5 [&::-webkit-details-marker]:hidden">
                {question}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-ocean motion-safe:transition-transform group-open:rotate-180">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="px-4 pb-4 text-sm/relaxed text-slate-700 sm:px-5 sm:text-base/relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
