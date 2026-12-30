import { CalendarClock, CalendarX, CreditCard, Wallet } from "lucide-react";
import { whatsapp } from "../contact";
import WhatsAppIcon from "../whatsapp-icon";

const policies = [
  {
    icon: Wallet,
    title: "Uang Muka (DP)",
    description: "Informasi mengenai uang muka dan konfirmasi ketersediaan armada dapat dikonsultasikan langsung dengan admin saat pemesanan.",
  },
  {
    icon: CreditCard,
    title: "Pembayaran & Pelunasan",
    description: "Metode pembayaran dan jadwal pelunasan akan diinformasikan oleh admin sebelum Anda mengonfirmasi pemesanan.",
  },
  {
    icon: CalendarX,
    title: "Pembatalan Pemesanan",
    description: "Apabila terdapat perubahan rencana perjalanan, hubungi admin untuk mengetahui ketentuan pembatalan dan pengembalian dana yang berlaku.",
  },
  {
    icon: CalendarClock,
    title: "Perubahan Jadwal",
    description: "Hubungi admin apabila Anda perlu mengubah jadwal perjalanan. Perubahan jadwal mengikuti ketersediaan armada dan ketentuan pemesanan.",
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
            <p className="mt-2 text-base/relaxed text-slate-600">{description}</p>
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
