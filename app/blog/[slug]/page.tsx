import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "../../Footer";
import RetentionChat from "../../RetentionChat";
import SiteNav from "../../SiteNav";
import { posts } from "../../content/blog";
import { breadcrumbSchema, JsonLd, pageMeta } from "../../seo";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return posts.find(p => p.slug === slug) ?? notFound();
};

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return pageMeta(`/blog/${post.slug}`, post.metaTitle, post.description, "article");
}

export default async function PostPage({ params }: Props) {
  const post = await find(params);
  const org = { "@id": "https://www.retentionmax.in/#org" };
  return <main className="services-page">
    <SiteNav />
    <article className="lp-article shell">
      <span className="services-kicker"><i /> <a href="/blog">BLOG</a> / <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "UTC" })}</time></span>
      <h1>{post.title}</h1>
      {post.intro.map(t => <p key={t}>{t}</p>)}
      {post.sections.map(s => <section key={s.h2}><h2>{s.h2}</h2>{s.text.map(t => <p key={t}>{t}</p>)}{s.list && <ul>{s.list.map(t => <li key={t}>{t}</li>)}</ul>}</section>)}
      <aside><h2>Read next</h2><ul className="lp-links">{[...post.related, { href: "/free-retention-audit", label: "Get a free retention audit" }].map(r => <li key={r.href}><a href={r.href}>{r.label} <span aria-hidden="true">↗</span></a></li>)}</ul></aside>
    </article>
    <Footer />
    <RetentionChat />
    <JsonLd graph={[
      { "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, image: "https://www.retentionmax.in/og.jpg", mainEntityOfPage: `https://www.retentionmax.in/blog/${post.slug}`, author: org, publisher: org },
      breadcrumbSchema(["Blog", "/blog"], [post.title, `/blog/${post.slug}`]),
    ]} />
  </main>;
}
