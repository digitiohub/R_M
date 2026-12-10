import AuditForm from "../AuditForm";
import Footer from "../Footer";
import RetentionChat from "../RetentionChat";
import SiteNav from "../SiteNav";
import type { FaqEntry } from "../content/site";
import { breadcrumbSchema, Faq, faqSchema, JsonLd, pageMeta } from "../seo";

export const metadata = pageMeta("/free-retention-audit", "Free Retention Audit for D2C Brands", "Get a free retention audit: we review your repeat purchase rate, CLTV, segments and journeys, and show where the revenue is hiding.");

const checks = [
  ["Repeat purchase rate", "How many customers come back, how quickly, and where they drop off between order one and order two."],
  ["Customer lifetime value", "What a customer is worth over time, and which products, channels and cohorts bring the best ones."],
  ["Segments", "Whether your audiences reflect how people really buy, or everyone receives the same message."],
  ["Journeys", "Which flows are live, which are missing, and where channels overlap or contradict each other."],
];

const faq: FaqEntry[] = [
  { question: "Is the retention audit really free?", answer: "Yes. There is no charge and no obligation to work with us afterwards." },
  { question: "What do I receive?", answer: "A review of your lifecycle, customer data, channel mix and technology, with prioritised next steps you can act on." },
  { question: "How long does it take to hear back?", answer: "The team normally replies within two business days of your request." },
  { question: "What do you need from me?", answer: "Your website, approximate monthly order volume, the platforms you use and the retention problem you most want to solve. The form takes a couple of minutes." },
];

export default function FreeAuditPage() {
  return <main className="services-page">
    <SiteNav />
    <header className="lp-hero shell">
      <span className="services-kicker"><i /> FREE RETENTION AUDIT</span>
      <h1>Free retention audit for D2C brands</h1>
      <p>We review your repeat purchase rate, customer lifetime value, segments and journeys, and show you where the revenue is hiding.</p>
      <div className="hero-actions"><a className="button lime" href="#audit">Request my audit <span aria-hidden="true">↓</span></a></div>
    </header>
    <section className="lp-section shell"><h2>What the free retention audit covers</h2><div className="rewards-grid">{checks.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="audit" id="audit">
      <div className="shell audit-grid">
        <div className="audit-copy"><h2>Find the revenue<br />already in your<br /><em>customer base.</em></h2><p>Tell us about your store. We’ll share the clearest next moves. No generic deck. No hard sell.</p></div>
        <AuditForm />
      </div>
    </section>
    <Faq items={faq} />
    <Footer />
    <RetentionChat />
    <JsonLd graph={[breadcrumbSchema(["Free retention audit", "/free-retention-audit"]), faqSchema(faq)]} />
  </main>;
}
