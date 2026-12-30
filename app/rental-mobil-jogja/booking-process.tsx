import { CarFront, Luggage, MapPin, MessageCircle } from "lucide-react";
import { whatsappInquiry } from "../contact";
import WhatsAppIcon from "../whatsapp-icon";

const steps = [
  {
    icon: CarFront,
    title: "Pilih Armada Anda",
    description: "Pilih kendaraan yang sesuai dengan jumlah penumpang, kebutuhan, dan anggaran perjalanan Anda.",
  },
  {
    icon: MessageCircle,
    title: "Hubungi Admin Kami",
    description: "Konsultasikan rencana perjalanan dan cek ketersediaan armada melalui WhatsApp.",
  },
  {
    icon: MapPin,
    title: "Konfirmasi Booking & Penjemputan",
    description: "Tentukan tanggal, waktu, lokasi penjemputan, dan konfirmasikan pemesanan bersama admin.",
  },
  {
    icon: Luggage,
    title: "Nikmati Perjalanan Anda",
    description: "Armada dan sopir siap menjemput sesuai jadwal yang disepakati. Saatnya menikmati perjalanan tanpa repot menyetir.",
  },
];

export default function BookingProcess() {
  return (
    <section aria-labelledby="booking-heading" className="bg-white px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px]">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-wider text-balance text-ocean">
            BOOKING MUDAH, PERJALANAN LEBIH NYAMAN
          </p>
          <h2 id="booking-heading" className="mt-3 text-3xl/tight font-bold text-balance lg:text-4xl/tight">
            Mulai Perjalanan Anda dalam 4 Langkah Mudah
          </h2>
          <p className="mt-4 text-base/relaxed text-pretty text-slate-600">
            Tak perlu repot mengatur transportasi selama di Jogja. Cahaya Waskitha Jogja siap membantu Anda mulai dari pemilihan armada hingga penjemputan.
          </p>
        </header>

        <ol role="list" className="mt-10 grid gap-6 pl-11 md:auto-rows-fr md:grid-cols-2 md:pl-0 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="relative">
              <span aria-hidden="true" className="absolute top-6 -left-11 z-10 grid size-8 place-items-center rounded-full bg-ocean text-sm font-bold text-white md:top-7 md:right-5 md:left-auto">
                {String(index + 1).padStart(2, "0")}
              </span>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-12 -bottom-12 -left-7 border-l-2 border-dashed border-ocean/40 md:top-11 md:-right-6 md:bottom-auto md:left-full md:border-t-2 md:border-l-0 ${index === 1 ? "md:hidden lg:block" : ""}`}
                />
              )}
              <div className="h-full rounded-2xl border border-ocean-line bg-white p-5 shadow-sm hover:border-ocean/40 hover:shadow-md motion-safe:transition-[box-shadow,border-color] sm:p-6">
                <div className="grid size-12 place-items-center rounded-xl bg-sky-50 text-ocean">
                  <Icon aria-hidden="true" className="size-6" />
                </div>
                <h3 className="mt-5 text-xl/tight font-bold text-balance">{title}</h3>
                <p className="mt-3 text-base/relaxed text-slate-600">{description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappInquiry("rental")}
            className="AhrefsAnalytics-event-whatsapp_click AhrefsAnalytics-prop-cta_location-booking_process inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ocean px-5 py-3 font-bold text-white hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Booking via WhatsApp
          </a>
          <a
            href="#unit-armada"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-ocean px-5 py-3 font-bold text-ocean hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean"
          >
            Lihat Pilihan Armada
          </a>
        </div>
      </div>
    </section>
  );
}
