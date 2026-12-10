import type { Metadata } from "next";

const title = "About RetentionMax | D2C Retention Marketing Team";
const description = "Meet the retention marketing team helping D2C brands turn first-time buyers into repeat customers with data-led lifecycle journeys.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, type: "website", url: "/about", siteName: "RetentionMax", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.retentionmax.in/" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://www.retentionmax.in/about" },
  ],
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} /></>;
}

