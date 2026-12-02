const advantages = [
  {
    title: "Terpercaya & Aman",
    description: "Seluruh armada terdaftar resmi dan diasuransikan, jadi perjalananmu lebih tenang.",
    icon: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-10 3 3 5-6",
  },
  {
    title: "Harga Transparan",
    description: "Harga yang tertera mencantumkan semua layanan yang dijanjikan, tanpa biaya tersembunyi.",
    icon: "M3 9h18v11H3zM4 6l15-2M6 12v1m12 3v1m-3-2.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  },
  {
    title: "Sopir Berpengalaman",
    description: "Sopir kami hafal medan dan rute wisata, membuat perjalanan lebih nyaman dan lancar.",
    icon: "M9 5H5v17h14V5h-4M9 2h6v5H9zM14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM8 19a4 4 0 0 1 8 0",
  },
  {
    title: "Layanan 24 Jam",
    description: "Tim kami siap membantu kapan pun kamu butuh, mulai dari pemesanan hingga di jalan.",
    icon: "M3 13v-1a9 9 0 0 1 18 0v1M4 12h3v7H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Zm16 0h-3v7h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2Zm-1 7c0 2-2 3-4 3h-3",
  },
];

export default function AdvantagesSection() {
  return (
    <section aria-labelledby="advantages-heading" className="relative isolate overflow-hidden border-t border-ocean-line bg-linear-to-tr from-amber-50 via-white to-sky-50 px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 -z-10 hidden size-64 rounded-full border border-amber-300/55 outline-1 outline-offset-16 outline-ocean/15 lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute top-12 left-5 -z-10 hidden h-18 w-20 bg-[radial-gradient(circle,var(--color-ocean)_1px,transparent_1.5px)] bg-size-[12px_12px] opacity-20 lg:block" />
      <div className="mx-auto max-w-[1200px]">
        <header className="mx-auto mb-8 max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-ocean uppercase">
            <span aria-hidden="true" className="size-2 rounded-full bg-amber-500" />
            Kenapa Pilih Kami
          </p>
          <h2 id="advantages-heading" className="mt-3 text-3xl/tight font-bold lg:text-4xl/tight">
            Keunggulan Layanan <span className="text-amber-700">Kami</span>
          </h2>
          <p className="mt-3 text-base/relaxed text-slate-700">
            Kami mendampingi perjalananmu di Jogja, dari pemesanan mobil hingga tiba di tujuan.
          </p>
        </header>

        <ul role="list" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(({ title, description, icon }) => (
            <li key={title} className="rounded-2xl border border-ocean-line bg-white p-6 shadow-lg shadow-ocean-ink/5">
              <div className="grid size-14 place-items-center rounded-xl bg-linear-to-br from-amber-200 to-amber-400 text-ocean-ink shadow-md shadow-amber-900/15">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-8">
                  <path d={icon} />
                </svg>
              </div>
              <h3 className="mt-5 text-xl/tight font-bold">{title}</h3>
              <p className="mt-2 text-sm/relaxed text-slate-700">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
