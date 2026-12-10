import Footer from "../Footer";
import SiteNav from "../SiteNav";
import { pageMeta } from "../seo";

export const metadata = pageMeta("/privacy", "Privacy Policy", "How RetentionMax collects, uses and protects the personal information you share on retentionmax.in.");

export default function PrivacyPage() {
  return <main className="services-page">
    <SiteNav />
    <article className="lp-article shell">
      <h1>Privacy policy</h1>
      <p>Last updated: 10 December 2026. This policy explains what RetentionMax (“we”) does with personal information collected on www.retentionmax.in.</p>
      <section><h2>What we collect</h2><ul>
        <li><b>Audit requests.</b> Your name, company, work email, phone number, website, order volume, platforms and the challenge you describe.</li>
        <li><b>Chat assistant.</b> The messages you type. Your chat history, and any contact details you enter in the chat, are also stored in your own browser.</li>
        <li><b>WhatsApp.</b> If you message us, we receive your number, profile name and messages.</li>
        <li><b>Usage data.</b> Standard server logs such as IP address and browser type and, where analytics is switched on, the pages you visit.</li>
      </ul></section>
      <section><h2>Why we use it</h2><p>To prepare your audit, answer you, follow up about our services, keep the site secure and understand how it is used. We rely on the consent you give when you submit a form or message us. We do not sell personal information.</p></section>
      <section><h2>Who processes it for us</h2><p>We share information only with service providers who need it to run the site, and some of them operate outside India:</p><ul>
        <li>Our hosting provider, and Resend, which delivers form submissions to our inbox.</li>
        <li>Anthropic, which generates the chat assistant’s replies. Please do not type sensitive information into the chat.</li>
        <li>Google Analytics, where it is switched on. It uses cookies.</li>
        <li>WhatsApp (Meta), if you choose to message us there.</li>
      </ul><p>We may also disclose information where the law requires it.</p></section>
      <section><h2>How long we keep it</h2><p>We keep enquiries for as long as we need them to respond and work with you, or as the law requires, and then delete them. You can clear the chat history at any time by clearing this site’s data in your browser.</p></section>
      <section><h2>Your rights</h2><p>You can ask us for a copy of your information, ask us to correct or delete it, and withdraw your consent. If you are in India, the Digital Personal Data Protection Act, 2023 also gives you the right to raise a grievance and to nominate someone to act for you.</p></section>
      <section><h2>Contact</h2><p>For any privacy request or complaint, write to <a href="mailto:hello@retentionmax.in">hello@retentionmax.in</a>. See also our <a href="/terms">terms of use</a>.</p></section>
    </article>
    <Footer />
  </main>;
}
