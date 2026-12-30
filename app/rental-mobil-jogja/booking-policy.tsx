import { CalendarClock, CalendarX, CreditCard, Wallet } from "lucide-react";
import { whatsapp } from "../contact";
import WhatsAppIcon from "../whatsapp-icon";

const policies = [
  {
    icon: Wallet,
    title: "Uang Muka (DP)",
    description: (
      <p>
        Untuk mengonfirmasi pemesanan armada, pelanggan dapat melakukan pembayaran uang muka (DP) minimal <strong>30% dari total biaya sewa</strong> setelah mencapai kesepakatan penyewaan dengan admin.
      </p>
    ),
  },
  {
    icon: CreditCard,
    title: "Pembayaran & Pelunasan",
    description: (
      <p>
        Pelunasan biaya sewa dapat dilakukan pada H-1 atau sebelum penjemputan. Adapun biaya tambahan seperti tol, parkir, dan overtime dapat dibayarkan setelah layanan selesai.
      </p>
    ),
  },
  {
    icon: CalendarX,
    title: "Ketentuan Pembatalan",
    description: (
      <p>
        Kami memahami bahwa rencana perjalanan dapat berubah sewaktu-waktu. Oleh karena itu, Cahaya Waskitha Jogja memberikan pengembalian DP sebesar <strong>100% untuk pembatalan H-3 atau lebih awal</strong> dan <strong>50% untuk pembatalan H-2</strong>. Sementara itu, pembatalan pada hari keberangkatan (Hari H) tidak dapat memperoleh pengembalian DP sebagai kompensasi atas armada yang telah dipersiapkan dan dialokasikan khusus untuk perjalanan Anda.
      </p>
    ),
  },
  {
    icon: CalendarClock,
    title: "Perubahan Jadwal",
    description: (
      <p>
        Pelanggan yang ingin mengubah jadwal penyewaan dapat segera menghubungi admin. Setelah jadwal baru disepakati, pelanggan dapat meminta invoice yang telah diperbarui sesuai kesepakatan.
      </p>
    ),
  },
];

const inquiry = "Halo Cahaya Waskitha Jogja, saya ingin bertanya mengenai ketentuan pemesanan rental mobil.";

export default function BookingPolicy() {
  return (
    <section aria-labelledby="booking-policy-heading" className="mt-12 lg:mt-18">
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold tracking-wider text-ocean">KETENTUAN PEMESANAN</p>
        <h2 id="booking-policy-heading" className="mt-3 text-3xl/tight font-bold text-balance lg:text-4xl/tight">
          Rencanakan Perjalanan dengan Lebih Tenang
        </h2>
        <p className="mt-4 text-base/relaxed text-pretty text-slate-600">
          Ketahui ketentuan pemesanan, pembayaran, dan perubahan jadwal sebelum memulai perjalanan bersama Cahaya Waskitha Jogja.
        </p>
      </header>

      <ol role="list" className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {policies.map(({ icon: Icon, title, description }, index) => (
          <li key={title} className="rounded-2xl border border-ocean-line bg-slate-50 p-5 sm:p-6">
            <div aria-hidden="true" className="flex items-center justify-between text-ocean">
              <Icon className="size-6" />
              <span className="text-sm font-bold tracking-wider tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-4 text-xl/tight font-bold text-balance lg:min-h-[2lh]">{title}</h3>
            <div className="mt-2 text-base/relaxed text-slate-600">{description}</div>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-col items-center gap-6 rounded-2xl bg-sky-50 p-6 text-center sm:p-8 lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-2xl">
          <h3 className="text-2xl/tight font-bold text-balance">Punya Pertanyaan Mengenai Pemesanan?</h3>
          <p className="mt-3 text-base/relaxed text-slate-600">
            Tim kami siap membantu Anda memahami ketentuan booking sebelum merencanakan perjalanan.
          </p>
        </div>
        <a
          href={`${whatsapp}?text=${encodeURIComponent(inquiry)}`}
          className="AhrefsAnalytics-event-whatsapp_click AhrefsAnalytics-prop-cta_location-booking_policy inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-ocean px-5 py-3 text-center text-sm font-bold text-white hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean sm:w-auto"
        >
          <WhatsAppIcon className="size-5 shrink-0" />
          Tanya Admin via WhatsApp
        </a>
      </div>
    </section>
  );
}
