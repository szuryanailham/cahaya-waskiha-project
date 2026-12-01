import Image from "next/image";

export default function AboutSection({ whatsapp }: { whatsapp: string }) {
  const fleetLink = `${whatsapp}?text=${encodeURIComponent("Halo CW Transport, saya ingin melihat pilihan armada rental mobil di Jogja.")}`;
  const tourLink = `${whatsapp}?text=${encodeURIComponent("Halo CW Transport, saya ingin tahu pilihan paket wisata Jogja.")}`;

  return (
    <section id="tentang-kami" aria-labelledby="about-heading" className="px-5 py-12 sm:px-8 lg:py-18">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div>
          <p className="inline-block rounded-full border border-amber-400 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900">
            Tentang CW Transport
          </p>
          <h2 id="about-heading" className="mt-4 text-3xl/tight font-bold text-ocean-ink lg:text-4xl/tight">
            Transportasi Nyaman untuk Setiap{" "}
            <span className="text-ocean">Perjalanan di Jogja</span>
          </h2>
          <div className="mt-6 space-y-4 text-base/relaxed text-slate-700">
            <p>
              Cahaya Waskitha Jogja menyediakan layanan rental mobil dan paket wisata untuk
              berbagai kebutuhan perjalanan, mulai dari liburan keluarga dan wisata rombongan
              hingga perjalanan kantor.
            </p>
            <p>
              Pilih armada sesuai kebutuhan dan jumlah penumpang. Hubungi kami lewat WhatsApp
              untuk menanyakan ketersediaan mobil atau mendiskusikan rencana wisata Anda di Jogja.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:w-fit sm:grid-cols-[auto_auto] sm:gap-3">
            <a href={fleetLink} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ocean bg-ocean px-2 py-2 text-center text-xs font-semibold text-white hover:bg-ocean-ink sm:px-5 sm:text-sm">
              <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 11 1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 17v2m14-2v2M7 14h.01M17 14h.01" />
                <rect x="3" y="11" width="18" height="6" rx="2" />
              </svg>
              <span>Tanya Pilihan Armada</span>
            </a>
            <a href={tourLink} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-amber-500 bg-white px-2 py-2 text-center text-xs font-semibold text-ocean hover:bg-amber-50 sm:px-5 sm:text-sm">
              <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15" />
              </svg>
              <span>Tanya Paket Wisata</span>
            </a>
          </div>
        </div>
        <Image
          src="/about.png"
          alt="Armada CW Transport dengan latar Tugu Jogja dan Candi Prambanan"
          width={1080}
          height={1080}
          sizes="(min-width: 1280px) 525px, (min-width: 768px) 44vw, 100vw"
          className="h-auto w-full rounded-[20px] border-b-[6px] border-amber-500 shadow-xl shadow-ocean-ink/10"
        />
      </div>
    </section>
  );
}
