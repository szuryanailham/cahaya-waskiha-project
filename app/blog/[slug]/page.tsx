import SiteFooter from "../../site-footer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache, Suspense } from "react";
import Markdown from "react-markdown";
import { formatPostDate, getPosts } from "../posts";
import { canonicalAlternates } from "../../seo";

type ArticleProps = { params: Promise<{ slug: string }> };

const findPost = cache(async (slug: string) => {
  const post = (await getPosts()).find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
});

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const { title, description } = await findPost(slug);
  return {
    title: `${title} | CW Transport`,
    description,
    alternates: canonicalAlternates(`/blog/${slug}`),
  };
}

export default function ArticlePage({ params }: ArticleProps) {
  return (
    <Suspense fallback={<p role="status" className="px-5 py-10 text-center text-ocean-ink">Memuat artikel…</p>}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: ArticleProps) {
  const { slug } = await params;
  const post = await findPost(slug);

  return (
    <>
      <main className="bg-slate-50 px-5 py-10 sm:px-8 lg:py-16">
        <article className="mx-auto max-w-3xl">
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ocean hover:underline">
            <span aria-hidden="true">←</span> Semua artikel
          </Link>
          <header className="mt-3">
            <time dateTime={post.date} className="text-sm font-semibold text-amber-800">{formatPostDate(post.date)}</time>
            <h1 className="mt-2 text-3xl/tight font-bold text-ocean-ink sm:text-4xl/tight">{post.title}</h1>
            <p className="mt-3 text-base/relaxed text-slate-700">{post.description}</p>
          </header>
          <div className="relative mt-6 aspect-video overflow-hidden rounded-2xl bg-ocean-line">
            <Image src={post.cover} alt={post.coverAlt} fill sizes="(min-width: 832px) 768px, 100vw" className="object-cover" />
          </div>
          <div className="mt-8 space-y-4 text-base/relaxed text-slate-700 [&_a]:font-semibold [&_a]:text-ocean [&_a]:underline [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ocean-ink [&_h3]:text-xl [&_h3]:font-bold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6">
            <Markdown skipHtml>{post.content}</Markdown>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
