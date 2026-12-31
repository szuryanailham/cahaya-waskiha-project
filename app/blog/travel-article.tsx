import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import SiteFooter from "../site-footer";
import { absoluteSiteUrl, canonicalAlternates } from "../seo";
import { formatPostDate, getAllPosts } from "./posts";
import "./article.css";

const brand = "Cahaya Waskitha Jogja";

export function BrandLink() {
  return <Link href="/rental-mobil-jogja" className="underline underline-offset-4">{brand}</Link>;
}

type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  author: string;
  category: string;
  tags: string[];
  date: string;
  updatedAt: string;
  minutes: number;
  cover: string;
  coverAlt: string;
};

export function articleMetadata(post: Article): Metadata {
  const { slug } = post;
  const { seoTitle: title, description, category, tags, date, updatedAt } = post;
  const images = [{ url: absoluteSiteUrl(post.cover), alt: post.coverAlt }];
  return {
    title, description,
    alternates: canonicalAlternates(`/blog/${slug}`),
    openGraph: {
      type: "article", title, description, images, locale: "id_ID",
      url: absoluteSiteUrl(`/blog/${slug}`), section: category, tags,
      publishedTime: date, modifiedTime: updatedAt,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

type Section = { id: string; title: string; content: ReactNode };

export async function TravelArticle({ post, sections }: { post: Article; sections: Section[] }) {
  const { slug } = post;
  const links = sections.map(({ id, title }) => (
    <li key={id}><a className="block py-2 hover:text-ocean hover:underline" href={`#${id}`}>{title}</a></li>
  ));
  const related = (await getAllPosts()).filter(other => other.slug !== slug).slice(0, 2);
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${slug}` },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", headline: post.title, description: post.description,
        mainEntityOfPage: absoluteSiteUrl(`/blog/${slug}`), image: absoluteSiteUrl(post.cover),
        author: post.author ? { "@type": "Organization", name: post.author } : undefined,
        datePublished: post.date, dateModified: post.updatedAt, articleSection: post.category,
        keywords: post.tags, inLanguage: "id-ID",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(({ name, path }, i) => ({
          "@type": "ListItem", position: i + 1, name, item: absoluteSiteUrl(path),
        })),
      },
    ],
  };

  return (
    <>
      <main className="bg-slate-50 px-5 py-8 text-ocean-ink sm:px-8 lg:py-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <article className="mx-auto max-w-[1100px]">
          <nav aria-label="Breadcrumb" className="mb-4 flex gap-1 text-xs text-slate-600 sm:mb-8 sm:gap-2 sm:text-sm">
            {crumbs.slice(0, -1).map(({ name, path }) => (
              <span key={path} className="shrink-0"><Link className="mr-1 text-ocean hover:underline sm:mr-2" href={path}>{name}</Link> /</span>
            ))}
            <span aria-current="page" className="truncate">{post.title}</span>
          </nav>
          <header className="max-w-4xl">
            {post.category && <p className="border-l-4 border-amber-400 pl-3 text-sm font-bold tracking-wide text-ocean uppercase">{post.category}</p>}
            <h1 className="mt-4 text-3xl/tight font-bold text-balance sm:text-4xl/tight lg:text-5xl/tight">{post.title}</h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
              {post.author && <strong className="text-ocean">{post.author === brand ? <BrandLink /> : post.author}</strong>}
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span>· {post.minutes} menit baca</span>
            </p>
          </header>
          <div className="relative mt-7 aspect-video overflow-hidden rounded-2xl bg-ocean-line">
            <Image src={post.cover} alt={post.coverAlt} fill preload sizes="(min-width: 1164px) 1100px, 100vw" className="object-cover" />
          </div>
          <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
            <div className="min-w-0 space-y-12">
              {sections.map(({ id, title, content }, index) => (
                <section key={id} aria-labelledby={id} className="blog-article-body">
                  <h2 id={id}>{title}</h2>
                  {content}
                  {index === 0 && (
                    <details className="rounded-xl border border-ocean-line bg-white p-4 lg:hidden">
                      <summary className="cursor-pointer font-bold text-ocean">Daftar isi</summary>
                      <ol className="mt-2 text-sm">{links}</ol>
                    </details>
                  )}
                </section>
              ))}
            </div>
            <nav aria-label="Daftar isi" className="sticky top-8 hidden self-start rounded-2xl border border-ocean-line bg-white p-5 text-sm/relaxed lg:block">
              <strong className="text-base text-ocean-ink">Daftar isi</strong>
              <ol className="mt-2 divide-y divide-ocean-line text-slate-700">{links}</ol>
            </nav>
          </div>
        </article>
        {related.length > 0 && (
          <aside className="mx-auto mt-14 max-w-[1100px] border-t border-ocean-line pt-8">
            <h2 className="text-2xl font-bold">Artikel terkait</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map(other => (
                <Link key={other.slug} href={`/blog/${other.slug}`} className="rounded-xl border border-ocean-line bg-white p-5 font-semibold text-ocean hover:underline">
                  {other.title} →
                </Link>
              ))}
            </div>
          </aside>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
