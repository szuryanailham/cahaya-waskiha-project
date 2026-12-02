import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main data-not-found className="grid min-h-dvh place-items-center bg-white px-6 py-10">
      <div className="grid w-full max-w-5xl items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-16">
        <Image
          src="/not-found.png"
          alt=""
          width={512}
          height={512}
          sizes="(min-width: 1080px) 480px, (min-width: 768px) 45vw, 256px"
          className="mx-auto h-auto w-full max-w-3xs md:max-w-lg"
        />
        <div className="text-center text-ocean-ink md:text-left">
          <p aria-hidden="true" className="text-7xl leading-none font-bold tracking-tight sm:text-8xl lg:text-9xl">
            404
          </p>
          <h1 className="mt-4 text-2xl/tight font-bold sm:text-3xl/tight">
            Halaman tidak ditemukan
          </h1>
          <p className="mt-3 text-base/relaxed text-slate-700">
            Halaman yang kamu cari mungkin sudah dipindahkan atau alamatnya keliru.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border-2 border-ocean px-7 text-sm font-bold text-ocean hover:bg-ocean hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
