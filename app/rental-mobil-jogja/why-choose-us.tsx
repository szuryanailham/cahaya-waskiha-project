import { CarFront, MapPin, MessagesSquare, ReceiptText, Route, Users } from "lucide-react";
import Image from "next/image";
import { whatsappInquiry } from "../contact";
import WhatsAppIcon from "../whatsapp-icon";

const reasons = [
  {
    icon: Route,
    title: "Perjalanan Fleksibel",
    description: "Sesuaikan perjalanan dengan kebutuhan dan destinasi pilihan keluarga Anda.",
  },
  {
    icon: ReceiptText,
    title: "Transparansi Harga",
    description: "Ketahui harga, fasilitas, dan ketentuan rental sebelum melakukan pemesanan.",
  },
  {
    icon: Users,
    title: "Perjalanan Tanpa Repot",
    description: "Nikmati kebersamaan bersama keluarga tanpa harus menyetir sendiri.",
  },
  {
    icon: MapPin,
    title: "Penjemputan Fleksibel",
    description: "Mulai perjalanan dari bandara, stasiun, hotel, atau lokasi yang disepakati.",
  },
  {
    icon: CarFront,
    title: "Pilihan Armada Lengkap",
    description: "Pilih kendaraan sesuai jumlah penumpang dan kebutuhan perjalanan Anda.",
  },
  {
    icon: MessagesSquare,
    title: "Pelayanan Personal",
    description: "Diskusikan kebutuhan perjalanan dan pilihan armada langsung bersama tim kami.",
  },
];

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-white px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12 xl:gap-16">
        <Image
          src="/why-choose-us.webp"
          alt="Ilustrasi sopir membantu keluarga membawa koper di samping mobil putih di depan rumah joglo"
          width={895}
          height={1120}
          loading="lazy"
          sizes="(min-width: 1264px) 455px, (min-width: 1024px) 37vw, (min-width: 520px) 480px, calc(100vw - 40px)"
          className="mx-auto aspect-[4/5] h-auto w-full max-w-[480px] rounded-2xl object-cover"
        />
        <div>
          <p className="text-sm font-bold tracking-wider text-ocean">MENGAPA CAHAYA WASKITHA JOGJA?</p>
          <h2 id="why-choose-heading" className="mt-3 text-3xl/tight font-bold text-balance lg:text-4xl/tight">
            Lebih dari Sekadar Rental Mobil, Kami Adalah Teman Perjalanan Anda
          </h2>
          <p className="mt-4 text-base/relaxed text-slate-600">
            Kami memahami bahwa setiap keluarga memiliki kebutuhan perjalanan yang berbeda. Karena itu, Cahaya Waskitha hadir untuk membantu Anda menikmati liburan di Jogja dengan lebih nyaman, praktis, dan tenang.
          </p>
          <ul className="my-8 grid gap-6 sm:grid-cols-2 xl:gap-x-8">
            {reasons.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-3">
                <Icon aria-hidden="true" strokeWidth={1.75} className="size-6 shrink-0 text-ocean" />
                <div>
                  <h3 className="text-base/6 font-bold">{title}</h3>
                  <p className="mt-1 text-sm/relaxed text-slate-600">{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <a
            href={whatsappInquiry("rental")}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ocean px-5 py-3 text-center text-sm font-bold text-white hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean sm:w-auto"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Konsultasikan Perjalanan Anda
          </a>
        </div>
      </div>
    </section>
  );
}
