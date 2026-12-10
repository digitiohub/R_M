"use client";

import { FormEvent, useState } from "react";

export default function AuditForm() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    // Native `required` can be bypassed (and older browsers skip it), so enforce the consent tick here too.
    const consent = form.elements.namedItem("consent") as HTMLInputElement;
    if (!consent.checked) {
      consent.setCustomValidity("Please tick the box to agree before submitting.");
      consent.reportValidity();
      return;
    }
    setSending(true); setResult(null);
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    // Accept "brand.com" as well as "https://brand.com"
    if (data.website && !/^https?:\/\//i.test(data.website.trim())) data.website = `https://${data.website.trim()}`;
    try {
      const res = await fetch("/api/audit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({})) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Please check your details.");
      setResult({ kind: "ok", text: "You’re in. We’ll review your retention journey and reply within two business days." });
      (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", { form: "retention_audit" });
      form.reset();
    } catch (err) {
      setResult({ kind: "error", text: err instanceof Error ? err.message : "Something went wrong. Please try again." });
    } finally { setSending(false); }
  }

  return (
      <form onSubmit={submit}>
        <div className="form-row"><label>Name *<input name="name" required minLength={2} autoComplete="name" placeholder="Your name" /></label><label>Company *<input name="company" required placeholder="Brand name" /></label></div>
        <div className="form-row"><label>Work email *<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label><label>Phone number *<input name="phone" type="tel" required minLength={7} maxLength={20} pattern="[0-9+\(\)\-\s]{7,20}" title="Enter a valid phone number" autoComplete="tel" placeholder="+91 98765 43210" /></label></div>
        <label>Website URL *<input name="website" type="text" inputMode="url" autoComplete="url" required pattern="(https?://)?([A-Za-z0-9\-]+\.)+[A-Za-z]{2,}([\/?#].*)?" title="Enter your website, for example yourbrand.com" placeholder="https://yourbrand.com" /></label>
        <div className="form-row"><label>Monthly order volume *<select name="orderVolume" required defaultValue=""><option value="" disabled>Select range</option><option>Under 1,000</option><option>1,000–5,000</option><option>5,000–20,000</option><option>20,000+</option></select></label><label>Existing platforms<input name="platforms" placeholder="Klaviyo, Bik, CleverTap, Bitespeed…" /></label></div>
        <label>Primary retention challenge *<textarea name="challenge" required minLength={10} placeholder="What’s keeping customers from coming back?" /></label>
        <label className="consent"><input type="checkbox" name="consent" value="true" required onChange={e => e.currentTarget.setCustomValidity("")} onInvalid={e => e.currentTarget.setCustomValidity("Please tick the box to agree before submitting.")} /><span>I agree to be contacted about my retention audit and accept the <a href="/privacy" target="_blank" rel="noopener">privacy policy</a>. <b className="req">*</b></span></label>
        <button type="submit" className="button lime submit" disabled={sending}>{sending ? "Building your audit…" : "Get my free audit"} <span aria-hidden="true">↗</span></button>
        <p className={`form-result ${result?.kind ?? ""}`} role="status" aria-live="polite">{result?.text}</p>
      </form>
  );
}
