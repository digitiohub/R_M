import type { Metadata } from "next";
import type { FaqEntry } from "./content/site";

const site = "https://www.retentionmax.in";

export function pageMeta(path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type, url: path, siteName: "RetentionMax", locale: "en_IN", images: ["/og.jpg"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

export const breadcrumbSchema = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: ([["Home", "/"], ...trail] as const).map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site + path })),
});

export const faqSchema = (faq: FaqEntry[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
});

export function JsonLd({ graph }: { graph: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} />;
}

/** Visible FAQ. Pair with faqSchema so the markup matches the page. */
export function Faq({ items }: { items: FaqEntry[] }) {
  return <section className="lp-section shell"><h2>Frequently asked questions</h2><div className="lp-faq">{items.map(f => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></section>;
}
