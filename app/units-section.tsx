import UnitCards from "./unit-cards";

export default function UnitsSection({ whatsapp, catalog = false }: { whatsapp: string; catalog?: boolean }) {
  return (
    <section
      id="unit-armada"
      aria-labelledby="units-heading"
      className={`relative isolate px-5 py-12 sm:px-8 lg:py-18 ${catalog ? "bg-slate-50 text-ocean-ink" : "bg-ocean text-white"}`}
    >
      {!catalog && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[url('/background-image.png')] bg-cover bg-center opacity-25"
        />
      )}
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto mb-8 max-w-xl text-center lg:mb-10">
          <h2 id="units-heading" className="text-3xl/tight font-bold lg:text-4xl/tight">
            {catalog ? "Pilihan Armada" : <>Pilihan Armada<br />Rental Mobil Jogja</>}
          </h2>
          <p className={`mt-3 text-base/relaxed ${catalog ? "text-slate-700" : "text-ocean-line"}`}>
            Paket 12 jam di wilayah DIY sudah termasuk mobil, BBM, dan sopir.
          </p>
          <p className={`mt-2 text-sm ${catalog ? "text-slate-700" : "text-ocean-line"}`}>
            Kapasitas penumpang di luar sopir. Kapasitas koper berlaku saat semua kursi penumpang terisi.
          </p>
          <a href="#ketentuan-sewa" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
            Lihat ketentuan sewa
          </a>
        </div>

        <UnitCards whatsapp={whatsapp} />
      </div>
    </section>
  );
}
