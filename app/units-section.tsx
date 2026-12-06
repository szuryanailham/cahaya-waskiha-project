import UnitCards from "./unit-cards";
import { units } from "./units";

const unitsByCapacity = [...units].sort((first, second) => first.passengers - second.passengers);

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

        <section aria-labelledby="unit-capacity-heading" className="mb-8 rounded-2xl border border-ocean-line bg-white p-3 text-ocean-ink sm:p-6 lg:mb-10">
          <h3 id="unit-capacity-heading" className="mb-4 text-xl/tight font-bold sm:text-2xl/tight">
            Pilih unit menurut jumlah penumpang
          </h3>
          <div className="overflow-hidden rounded-xl border border-ocean-line">
            <table aria-labelledby="unit-capacity-heading" aria-describedby="unit-capacity-note" className="w-full table-fixed text-left text-xs sm:text-sm lg:text-base">
              <colgroup>
                <col className="w-[41%]" />
                <col className="w-[28%]" />
                <col className="w-[31%]" />
              </colgroup>
              <thead className="bg-ocean-line/60 text-ocean-ink">
                <tr>
                  <th scope="col" className="px-2 py-3 font-semibold sm:px-4">Unit</th>
                  <th scope="col" className="px-2 py-3 font-semibold sm:px-4">Kapasitas</th>
                  <th scope="col" className="px-2 py-3 text-right font-semibold sm:px-4">Tarif 12 jam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ocean-line border-t border-ocean-line">
                {unitsByCapacity.map(({ id, name, passengers, price }) => (
                  <tr key={id} className="even:bg-slate-50">
                    <th scope="row" className="px-2 py-3 font-semibold sm:px-4">
                      {catalog ? name : (
                        <a href={`#${id}`} className="text-ocean underline underline-offset-2 hover:text-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean">
                          {name}
                        </a>
                      )}
                    </th>
                    <td className="px-2 py-3 text-slate-700 sm:px-4">{passengers} penumpang</td>
                    <td className="px-2 py-3 text-right font-semibold tabular-nums text-ocean sm:px-4">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p id="unit-capacity-note" className="mt-3 text-xs/relaxed text-slate-700 sm:text-sm/relaxed">
            Kapasitas di luar sopir. Tarif berlaku untuk perjalanan di wilayah DIY dan mencakup kendaraan, sopir, serta BBM. Ketersediaan dikonfirmasi saat pemesanan.
          </p>
        </section>

        <UnitCards whatsapp={whatsapp} />
      </div>
    </section>
  );
}
