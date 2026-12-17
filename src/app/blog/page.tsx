import type { Metadata } from "next";
import Link from "next/link";
import { PublicFooter, PublicHeader } from "@/components/public-site";
import { posts } from "./posts";

export const metadata: Metadata = { title: "Job search notes", description: "Practical, human advice for organizing applications, interviews and follow-ups.", alternates: { canonical: "/blog" } };
export default function BlogPage() {
  return <div className="min-h-screen bg-[#F1F0E9] text-[#20221C]"><PublicHeader/><main className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"><p className="font-mono text-xs uppercase tracking-[.16em] text-[#6656B5]">CareerDex field notes</p><h1 className="mt-4 max-w-3xl font-[family-name:var(--font-editorial)] text-5xl leading-[1.02] sm:text-7xl">Job searching is work. The paperwork can behave.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-[#65695F]">Clear, researched advice for keeping your search moving, with fewer lost links and fewer emails that begin “just circling back.”</p><section className="mt-12 grid gap-4 md:grid-cols-2">{posts.map((post) => <article key={post.slug} className="rounded-xl border border-[#D5D6CB] bg-[#FAF9F4] p-6 sm:p-8"><p className="text-sm text-[#65695F]">{post.readTime} · {new Date(post.date).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "UTC" })}</p><h2 className="mt-4 text-2xl font-semibold"><Link className="hover:text-[#6656B5]" href={`/blog/${post.slug}`}>{post.title}</Link></h2><p className="mt-3 text-sm leading-6 text-[#65695F]">{post.description}</p><Link className="mt-5 inline-block text-sm font-bold text-[#6656B5]" href={`/blog/${post.slug}`}>Read the article →</Link></article>)}</section></main><PublicFooter/></div>;
}
