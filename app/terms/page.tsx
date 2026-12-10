import Footer from "../Footer";
import SiteNav from "../SiteNav";
import { pageMeta } from "../seo";

export const metadata = pageMeta("/terms", "Terms of Use", "The terms that apply when you use the RetentionMax website and request a free retention audit.");

export default function TermsPage() {
  return <main className="services-page">
    <SiteNav />
    <article className="lp-article shell">
      <h1>Terms of use</h1>
      <p>Last updated: 10 December 2026. These terms apply to your use of www.retentionmax.in, run by RetentionMax. By using the site you accept them.</p>
      <section><h2>The site and its content</h2><p>The site, articles and chat assistant offer general information, not professional, legal or financial advice. Dashboards marked “illustrative sample data” are examples and do not show client results. The assistant is automated and can make mistakes, so please confirm anything important with our team.</p></section>
      <section><h2>The free retention audit</h2><p>The audit is free and carries no obligation on either side. We may decline a request. Any paid work is covered by a separate written agreement.</p></section>
      <section><h2>Results</h2><p>Outcomes depend on your products, data and market. We do not guarantee a specific result from advice on this site.</p></section>
      <section><h2>Ownership</h2><p>RetentionMax owns the content and design of this site. Client names and logos belong to their owners. You may quote short passages with a link back.</p></section>
      <section><h2>Acceptable use</h2><p>Please give accurate information in forms, and do not misuse the site, attempt to disrupt it or send automated requests to the form or chat.</p></section>
      <section><h2>Links and liability</h2><p>We are not responsible for other websites we link to. To the extent the law allows, we are not liable for indirect losses arising from use of this site.</p></section>
      <section><h2>Law and contact</h2><p>These terms are governed by the laws of India. Questions: <a href="mailto:hello@retentionmax.in">hello@retentionmax.in</a>. See also our <a href="/privacy">privacy policy</a>.</p></section>
    </article>
    <Footer />
  </main>;
}
