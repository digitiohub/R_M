import Footer from "../Footer";
import RetentionChat from "../RetentionChat";
import SiteNav from "../SiteNav";
import { posts } from "../content/blog";
import { breadcrumbSchema, JsonLd, pageMeta } from "../seo";

export const metadata = pageMeta("/blog", "D2C Retention Marketing Blog", "Guides on retention marketing, CLTV, WhatsApp and email journeys, loyalty and win-back campaigns for Indian D2C brands.");

export default function BlogPage() {
  return <main className="services-page">
    <SiteNav />
    <header className="lp-hero shell">
      <span className="services-kicker"><i /> BLOG</span>
      <h1>D2C retention marketing blog</h1>
      <p>Practical guides on WhatsApp and email journeys, loyalty, win-back and customer lifetime value for Indian D2C brands.</p>
    </header>
    <section className="lp-section shell"><h2>Retention marketing guides</h2><div className="rewards-grid">{posts.map(p => <article key={p.slug}><span>{new Date(p.date).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "UTC" })}</span><h3><a href={`/blog/${p.slug}`}>{p.title}</a></h3><p>{p.description}</p></article>)}</div></section>
    <section className="lp-section shell"><p>Looking for RFM, cohort and CLTV guides? Read the <a href="https://thecltvguy.retentionmax.in/blog">customer lifetime value blog by The CLTV Guy</a>.</p></section>
    <Footer />
    <RetentionChat />
    <JsonLd graph={[breadcrumbSchema(["Blog", "/blog"])]} />
  </main>;
}
