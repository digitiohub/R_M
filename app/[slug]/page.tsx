import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "../Footer";
import RetentionChat from "../RetentionChat";
import SiteNav from "../SiteNav";
import { landings } from "../content/landings";
import { whatsappLink } from "../content/site";
import { breadcrumbSchema, Faq, faqSchema, JsonLd, pageMeta } from "../seo";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return landings.find(l => l.slug === slug) ?? notFound();
};

export const generateStaticParams = () => landings.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await find(params);
  return pageMeta(`/${page.slug}`, page.title, page.description);
}

export default async function LandingPage({ params }: Props) {
  const page = await find(params);
  return <main className="services-page">
    <SiteNav />
    <header className="lp-hero shell">
      <span className="services-kicker"><i /> <a href="/services">SERVICES</a> / {page.name.toUpperCase()}</span>
      <h1>{page.h1}</h1>
      <p>{page.lede}</p>
      <div className="hero-actions"><a className="button lime" href="/free-retention-audit">Get your free retention audit <span aria-hidden="true">↗</span></a><a className="text-link" href={whatsappLink(`Hi RetentionMax, I’d like to know more about ${page.name}.`)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div>
    </header>
    <section className="lp-section shell lp-split"><h2>{page.intro.h2}</h2><div>{page.intro.text.map(t => <p key={t}>{t}</p>)}</div></section>
    {[page.journeys, page.scope].map(block => <section className="lp-section shell" key={block.h2}><h2>{block.h2}</h2><div className="rewards-grid">{block.items.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>)}
    <Faq items={page.faq} />
    <section className="lp-section shell"><h2>More retention marketing services</h2><ul className="lp-links">{landings.filter(l => l !== page).map(l => <li key={l.slug}><a href={`/${l.slug}`}>{l.h1} <span aria-hidden="true">↗</span></a></li>)}</ul></section>
    <section className="services-close"><div className="shell"><span>NOT SURE WHERE TO START?</span><h2>Start with the customer.<br /><em>We’ll map the system.</em></h2><p>A focused retention audit will identify the clearest opportunities across your lifecycle, channels and data.</p><a href="/free-retention-audit">Get your free retention audit <span aria-hidden="true">↗</span></a></div></section>
    <Footer />
    <RetentionChat />
    <JsonLd graph={[
      { "@type": "Service", name: page.h1, serviceType: page.name, description: page.description, url: `https://www.retentionmax.in/${page.slug}`, areaServed: "IN", provider: { "@id": "https://www.retentionmax.in/#org" } },
      breadcrumbSchema(["Services", "/services"], [page.name, `/${page.slug}`]),
      faqSchema(page.faq),
    ]} />
  </main>;
}
