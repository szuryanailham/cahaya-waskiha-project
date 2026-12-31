import SiteFooter from "../site-footer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatPostDate, getAllPosts } from "./posts";

import { canonicalAlternates } from "../seo";

export const metadata: Metadata = {
  alternates: canonicalAlternates("/blog"),
  title: "Panduan Wisata Jogja | Cahaya Waskitha Jogja",
  description:
    "Baca panduan Cahaya Waskitha Jogja untuk merencanakan wisata di Jogja, memilih armada, dan menyusun rute perjalanan.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <>
      <main>
        <section aria-labelledby="blog-heading" className="relative isolate overflow-hidden rounded-b-3xl bg-ocean-ink px-5 pt-16 pb-10 text-white sm:px-8 md:pt-28 lg:pt-40 lg:pb-14">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,43,64,0.96),rgba(7,87,125,0.78)),url('/background-image.png')] bg-cover bg-center" />
          <div className="mx-auto grid max-w-[1200px] items-end gap-6 md:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-amber-300 uppercase">
                <span aria-hidden="true" className="h-0.5 w-5 bg-current" />
                Blog CW Transport
              </p>
              <h1 id="blog-heading" className="mt-4 text-3xl/tight font-bold sm:text-4xl/tight lg:text-5xl/tight">
                Panduan Wisata Jogja
              </h1>
            </div>
            <p className="border-l-2 border-amber-300 pl-4 text-base/relaxed text-ocean-line sm:pl-5">
              Rekomendasi destinasi dan panduan memilih armada untuk liburan keluarga atau perjalanan rombongan di Jogja.
            </p>
          </div>
        </section>

        <section aria-label="Daftar artikel" className="bg-slate-50 px-5 py-12 sm:px-8 lg:py-18">
          <ul role="list" className="mx-auto grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((post) => (
              <li key={post.slug} className="flex flex-col rounded-3xl border border-ocean-line bg-white p-3 shadow-sm shadow-ocean-ink/10">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ocean-line">
                  <Image src={post.cover} alt={post.coverAlt} fill sizes="(min-width: 1280px) 260px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
                  <time dateTime={post.date} className="text-sm font-semibold text-amber-800">{formatPostDate(post.date)}</time>
                  <h2 className="mt-2 text-lg/tight font-bold text-ocean-ink">{post.title}</h2>
                  <p className="mt-2 mb-4 text-sm/relaxed text-slate-700">{post.description}</p>
                  <Link href={`/blog/${post.slug}`} aria-label={`Baca artikel ${post.title}`} className="mt-auto flex min-h-11 items-center justify-end gap-2 border-t border-ocean-line font-semibold text-ocean hover:underline">
                    Baca artikel <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          {posts.length === 0 && <p className="text-center text-slate-700">Belum ada artikel.</p>}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
