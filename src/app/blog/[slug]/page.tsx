import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicFooter, PublicHeader } from "@/components/public-site";
import { posts } from "../posts";

export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const post = posts.find((entry) => entry.slug === slug); if (!post) return {};
  return { title: post.title, description: post.description, alternates: { canonical: `/blog/${slug}` }, openGraph: { type: "article", publishedTime: `${post.date}T09:00:00+05:30`, title: post.title, description: post.description } };
}
export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = posts.find((entry) => entry.slug === slug); if (!post) notFound();
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.description, datePublished: `${post.date}T09:00:00+05:30`, author: { "@type": "Organization", name: "CareerDex" }, publisher: { "@type": "Organization", name: "CareerDex", url: "https://careerdex.in" }, mainEntityOfPage: `https://careerdex.in/blog/${post.slug}` };
  return <div className="min-h-screen bg-[#F1F0E9] text-[#20221C]"><PublicHeader/><main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/><Link href="/blog" className="text-sm font-semibold text-[#6656B5]">← All field notes</Link><article><p className="mt-8 font-mono text-xs uppercase tracking-[.16em] text-[#6656B5]">CareerDex field notes · {post.readTime}</p><h1 className="mt-4 font-[family-name:var(--font-editorial)] text-5xl leading-[1.02] sm:text-6xl">{post.title}</h1><p className="mt-5 text-lg leading-8 text-[#65695F]">{post.description}</p>{post.sections.map((section) => <section key={section.heading} className="mt-10"><h2 className="text-2xl font-semibold">{section.heading}</h2>{section.body.map((paragraph) => <p key={paragraph} className="mt-4 whitespace-pre-line text-base leading-8 text-[#41443C]">{paragraph}</p>)}</section>)}<section className="mt-10 border-t border-[#D5D6CB] pt-6"><h2 className="text-sm font-bold uppercase tracking-wide">Sources and further reading</h2><ul className="mt-3 space-y-2">{post.sources.map((source) => <li key={source.url}><a className="text-sm text-[#6656B5] underline" href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section></article></main><PublicFooter/></div>;
}
