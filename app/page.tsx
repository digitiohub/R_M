"use client";

import { Fragment, useEffect, useRef } from "react";
import MaxApproach from "./MaxApproach";
import RetentionChat from "./RetentionChat";
import Footer from "./Footer";
import SiteNav from "./SiteNav";
import AuditForm from "./AuditForm";
import TestimonialSlider from "./TestimonialSlider";
import RewardsSection from "./RewardsSection";
import { clients, testimonials } from "./content/site";

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1000, y: -1000, active: false };
    let width = 0;
    let height = 0;
    let frame = 0;
    let stars: Array<{ x: number; y: number; size: number; speed: number; phase: number; drift: number; color: string; depth: number }> = [];

    const createStars = () => {
      const palette = ["145,178,255", "196,176,255", "255,142,188", "255,211,111", "177,218,255"];
      const count = Math.min(360, Math.max(140, Math.floor((width * height) / 5200)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() < 0.08 ? Math.random() * 1.65 + 1.1 : Math.random() * 0.75 + 0.25,
        speed: Math.random() * 0.12 + 0.025,
        phase: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.045,
        color: palette[Math.floor(Math.random() * palette.length)],
        depth: Math.random() * 0.7 + 0.3,
      }));
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      createStars();
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (!reducedMotion) {
          star.y += star.speed;
          star.x += star.drift;
          if (star.y > height + 4) star.y = -4;
          if (star.x > width + 4) star.x = -4;
          if (star.x < -4) star.x = width + 4;
        }

        let drawX = star.x;
        let drawY = star.y;
        let angle = 0;
        let influence = 0;
        if (pointer.active && !reducedMotion) {
          const dx = star.x - pointer.x;
          const dy = star.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          influence = Math.max(0, 1 - distance / 190);
          if (influence > 0) {
            const swirl = influence * influence * 18 * star.depth;
            angle = Math.atan2(dy, dx) + Math.PI / 2;
            drawX += Math.cos(angle) * swirl + (dx / Math.max(distance, 1)) * influence * 8;
            drawY += Math.sin(angle) * swirl + (dy / Math.max(distance, 1)) * influence * 8;
          }
        }

        const twinkle = (0.25 + Math.sin(time * 0.001 + star.phase) * 0.12) * star.depth;
        const radius = star.size * (1 + influence * 0.8);
        context.save();
        context.translate(drawX, drawY);
        context.fillStyle = `rgba(${star.color},${twinkle + influence * 0.35})`;
        if (radius > 1.25 || influence > 0.55) {
          context.shadowColor = `rgba(${star.color},.8)`;
          context.shadowBlur = 5 + influence * 8;
        }
        context.beginPath();
        context.arc(0, 0, radius, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}

const buildServices = [
  { name: "Email Marketing", href: "/email-marketing-for-d2c", icon: "/service-icons/email.svg", tag: "EMAIL", kicker: "EMAIL MARKETING", color: "#d65cff", desc: "Send personalized emails at scale—from a welcome series to perfectly timed win-back." },
  { name: "WhatsApp Marketing", href: "/whatsapp-marketing-for-d2c", icon: "/service-icons/whatsapp.svg", tag: "WA", kicker: "CONVERSATIONAL GROWTH", color: "#2db6f5", desc: "High-intent conversations, automated thoughtfully around purchases, replenishment and support." },
  { name: "SMS Campaigns", href: "/sms-marketing-for-d2c", icon: "/service-icons/sms.svg", tag: "SMS", kicker: "TIMELY CONVERSION", color: "#f08c28", desc: "Concise, well-timed messages built for urgency without eroding customer trust." },
  { name: "Web Push", href: "/web-push-for-d2c", icon: "/service-icons/push.svg", tag: "PUSH", kicker: "RE-ENGAGEMENT LAYER", color: "#5bd12a", desc: "Bring known customers back with that nudge at the right moment." },
  { name: "Segmentation", icon: "/service-icons/segmentation.svg", tag: "DATA", kicker: "SHARPER RELEVANCE", desc: "Turn behavioral and purchase data into living audiences your team can actually activate." },
  { name: "Automation", icon: "/service-icons/automation.svg", tag: "FLOW", kicker: "ALWAYS-ON JOURNEYS", desc: "A connected journey system that reacts to what each customer does next." },
  { name: "Retention Analytics", icon: "/service-icons/analytics.svg", tag: "LTV", kicker: "CLEAR ATTRIBUTION", desc: "See what creates the second order, increases lifetime value and compounds over time." },
  { name: "Rewards", href: "/loyalty-referral-programs", icon: "/service-icons/rewards.svg", tag: "REWARDS", kicker: "POINTS & PERKS", color: "#f7c61f", desc: "Reward programs that make every purchase feel worth it and bring customers back for more." },
  { name: "Referrals", href: "/loyalty-referral-programs", icon: "/service-icons/referrals.svg", tag: "REFER", kicker: "WORD-OF-MOUTH GROWTH", color: "#ff6fb0", desc: "Referral incentives that turn happy customers into your most trusted acquisition channel." },
  { name: "Loyalty", href: "/loyalty-referral-programs", icon: "/service-icons/loyalty.svg", tag: "LOYALTY", kicker: "LONG-TERM RELATIONSHIPS", color: "#ff5a5a", desc: "Loyalty experiences that turn repeat buyers into brand advocates." },
];

const cases = [
  { type: "Beauty brand", brand: "LUMA", mark: "L", tags: ["SKINCARE", "LIFECYCLE"], signal: "+18% AOV", stat: "42%", label: "customer lifetime value growth", tone: "violet" },
  { type: "Fashion retailer", brand: "FORM", mark: "F", tags: ["APPAREL", "LOYALTY"], signal: "2.4× REPEAT", stat: "35%", label: "increase in repeat purchases", tone: "lime" },
  { type: "Food subscription", brand: "DAILY", mark: "D", tags: ["SUBSCRIPTION", "WIN-BACK"], signal: "−16% CAC", stat: "28%", label: "churn reduction", tone: "blue" },
  { type: "D2C brand", brand: "NORTH", mark: "N", tags: ["COMMERCE", "WHATSAPP"], signal: "+31% CVR", stat: "3×", label: "ROI through WhatsApp automation", tone: "dark" },
];

const lifecycle = ["First purchase", "Engagement", "Repeat purchase", "Loyalty", "Revenue growth"];
const lifecycleIcons = [
  { main: "01", badges: ["BAG", "NEW"] },
  { main: "02", badges: ["♡", "OPEN"] },
  { main: "03", badges: ["↻", "2ND"] },
  { main: "04", badges: ["★", "VIP"] },
  { main: "05", badges: ["↗", "LTV"] },
];
const processSteps = [
  { n: "01", name: "Diagnose", art: "radar", desc: "Audit the data, journeys, creative and economics.", detail: "We identify lifecycle leaks, measurement gaps and the highest-value opportunities.", output: "Opportunity map", duration: "WEEK 01", bars: [48, 72, 38] },
  { n: "02", name: "Design", art: "journey", desc: "Map the lifecycle and prioritize the biggest levers.", detail: "Every channel, trigger and message gets a clear role in the customer relationship.", output: "Journey blueprint", duration: "WEEK 02", bars: [68, 44, 82] },
  { n: "03", name: "Deploy", art: "rocket", desc: "Build, test and launch the connected experience.", detail: "We turn the blueprint into production-ready flows, campaigns and measurement.", output: "Live retention system", duration: "WEEKS 03–04", bars: [35, 64, 94] },
  { n: "04", name: "Compound", art: "growth", desc: "Measure, learn and improve every cycle.", detail: "A continuous testing rhythm converts customer behavior into stronger performance.", output: "Growth cadence", duration: "ONGOING", bars: [78, 91, 63] },
];
const integrations = ["BIK", "BITESPEED", "CLEVERTAP", "MOENGAGE", "WEBENGAGE", "OMNISEND", "KLAVIYO", "BREVO", "BUSINESS ON BOTS", "KWIK ENGAGE", "SHOPIFY", "CONVERT WAY", "INTERAKT"];
const integrationsReversed = integrations.slice().reverse();

// Switched off for now at the client's request. Set to true to bring a section back.
const SHOW_WORK = false;
const SHOW_MASTERCLASS = false;

const journeyNodes = [
  { icon: "order", x: 32, y: 59, color: "#9487ff" },
  { icon: "email", x: 70, y: 59, color: "#d65cff" },
  { icon: "whatsapp", x: 106, y: 24, color: "#25d366" },
  { icon: "sms", x: 106, y: 94, color: "#f08c28" },
  { icon: "loyalty", x: 148, y: 59, color: "#d8ff3e" },
];

function StepArt({ kind }: { kind: string }) {
  if (kind === "radar") return <><em className="rd-ring r1"/><em className="rd-ring r2"/><em className="rd-ring r3"/><em className="rd-cross"/><em className="rd-beam"/><em className="rd-dot d1"/><em className="rd-dot d2"/><em className="rd-dot d3"/><em className="rd-core"/></>;
  if (kind === "journey") return <svg className="jm-svg" viewBox="0 0 180 118"><path className="jm-path" d="M32 59H70M70 59C90 59 84 24 106 24M70 59C90 59 84 94 106 94M106 24C128 24 124 59 148 59M106 94C128 94 124 59 148 59"/>{journeyNodes.map(n => <g key={n.icon}><rect x={n.x - 12} y={n.y - 12} width="24" height="24" rx="7" fill={n.color}/><image href={`/service-icons/${n.icon}.svg`} x={n.x - 7} y={n.y - 7} width="14" height="14"/></g>)}<text x="32" y="86">ORDER 1</text><text x="148" y="86">ORDER 2</text></svg>;
  if (kind === "growth") return <><em className="gr-panel p1"><em/><em/></em><em className="gr-panel p2"><em/></em><svg className="gr-svg" viewBox="0 0 200 100" preserveAspectRatio="none"><defs><linearGradient id="grLine" x1="0" x2="1"><stop offset="0" stopColor="#285bff"/><stop offset=".6" stopColor="#9487ff"/><stop offset="1" stopColor="#d8ff3e"/></linearGradient><linearGradient id="grFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9487ff" stopOpacity=".35"/><stop offset="1" stopColor="#9487ff" stopOpacity="0"/></linearGradient></defs><path className="gr-area" d="M10 82 L50 66 L88 72 L128 44 L168 30 L190 16 L190 94 L10 94Z" fill="url(#grFill)"/><path className="gr-line" pathLength="1" d="M10 82 L50 66 L88 72 L128 44 L168 30 L190 16" fill="none" stroke="url(#grLine)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg><em className="gr-pt q1"/><em className="gr-pt q2"/><em className="gr-pt q3"/><em className="gr-pt q4"/><em className="gr-pt q5"/><em className="gr-refresh"><em/></em></>;
  return <><em className="rk-star s1"/><em className="rk-star s2"/><em className="rk-star s3"/><em className="rk-star s4"/><em className="rk-rocket"><em className="rk-body"/><em className="rk-win"/><em className="rk-fin f1"/><em className="rk-fin f2"/><em className="rk-flame"/></em><em className="rk-pad"/></>;
}

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  const engine = useRef<HTMLDivElement>(null);
  const manifest = useRef<HTMLElement>(null);
  const servicesSection = useRef<HTMLElement>(null);
  const servicesTrack = useRef<HTMLDivElement>(null);
  const lifecycleSection = useRef<HTMLElement>(null);
  const workSection = useRef<HTMLElement>(null);
  const whySection = useRef<HTMLElement>(null);
  const processSection = useRef<HTMLElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!engine.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const x = (e.clientX / innerWidth - .5) * 14;
      const y = (e.clientY / innerHeight - .5) * 10;
      engine.current.style.setProperty("--rx", `${-y}deg`);
      engine.current.style.setProperty("--ry", `${x}deg`);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const section = processSection.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = whySection.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.22 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = workSection.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = lifecycleSection.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) section.classList.add("is-visible");
      },
      { threshold: 0.18 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = servicesSection.current;
    const track = servicesTrack.current;
    if (!section || !track) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      if (innerWidth <= 900) {
        track.style.transform = "";
        return;
      }
      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(distance, 1)));
      const travel = Math.max(0, track.scrollWidth - innerWidth + 64);
      track.style.transform = `translate3d(${-progress * travel}px,0,0)`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const section = manifest.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.28 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Starfield />
      <SiteNav home />

      <section className="hero shell" id="top">
        <div className="eyebrow"><i /> RETENTION, ENGINEERED FOR GROWTH</div>
        <h1>Turn first-time buyers<br />into <em>lifelong</em> customers.</h1>
        <p className="hero-copy">RetentionMax is a D2C retention marketing agency in India. We build data-driven journeys across Email, WhatsApp, SMS and Web Push that grow repeat purchases, customer lifetime value and sustainable revenue.</p>
        <div className="hero-actions"><a className="button lime" href="#audit">Get your free retention audit <Arrow /></a><a className="text-link" href="#approach">Explore our approach ↓</a></div>
        <div className="engine-scene" ref={engine} aria-label="Animated retention growth engine">
          <div className="orbit orbit-one"><b className="channel c-email"><img src="/service-icons/email.svg" alt="" width="30" height="30" /></b><b className="channel c-sms"><img src="/service-icons/sms.svg" alt="" width="30" height="30" /></b><b className="channel c-wa"><img src="/service-icons/whatsapp.svg" alt="" width="30" height="30" /></b><b className="channel c-push"><img src="/service-icons/push.svg" alt="" width="30" height="30" /></b></div>
          <div className="orbit orbit-two" />
          <div className="engine">
            <span className="engine-ring one" /><span className="engine-ring two" />
            <div className="engine-core"><img src="/max-logo.svg" alt="Max" width="285" height="100" /><small>APPROACH</small></div>
          </div>
          <div className="pulse p1" /><div className="pulse p2" />
        </div>
        <div className="hero-foot"><span>SCROLL TO BUILD THE LIFECYCLE</span><span>01 — 05</span></div>
      </section>

      <div className="ribbon-stage" aria-label="Retention channels and lifecycle">
        <div className="marquee diagonal purple"><div>{Array.from({length:4},()=>["EMAIL MARKETING","WHATSAPP","SMS","WEB PUSH","SEGMENTATION","AUTOMATION"]).flat().map((x,i)=><span key={i}>{x} ✦ </span>)}</div></div>
        <div className="marquee diagonal lime-band"><div>{Array.from({length:4},()=>["FIRST PURCHASE","ENGAGEMENT","REPEAT PURCHASE","LOYALTY","REVENUE GROWTH"]).flat().map((x,i)=><span key={i}>{x} → </span>)}</div></div>
      </div>

      <section className="agency shell">
        <div className="agency-copy">
          <h2>A retention marketing agency for D2C brands in India</h2>
          <div>
            <p>RetentionMax plans, builds and runs the customer journeys that bring first-time buyers back: welcome, abandoned cart, post-purchase, replenishment and win-back. We work inside the tools you already use and measure everything against repeat purchase rate and customer lifetime value.</p>
            <p>Our work covers <a href="/whatsapp-marketing-for-d2c">WhatsApp marketing for D2C brands</a>, <a href="/email-marketing-for-d2c">lifecycle email marketing</a>, <a href="/sms-marketing-for-d2c">SMS</a>, <a href="/web-push-for-d2c">web push</a> and <a href="/loyalty-referral-programs">loyalty and referral programs</a>. Not sure where to begin? Start with a <a href="/free-retention-audit">free retention audit</a>.</p>
          </div>
        </div>
        <div className="client-logos">
          <h3>Brands we work with</h3>
          <div className="client-marquee">
            {/* The list runs twice so the strip loops without a gap; the copy is hidden from screen readers. */}
            <ul>{[...clients, ...clients].map((c, i) => <li key={i} aria-hidden={i >= clients.length || undefined}><img src={c.logo} alt={i < clients.length ? c.name : ""} width={c.width} height={c.height} loading="lazy" /></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="manifest shell" ref={manifest}>
        <span className="section-no">02 / THE SHIFT</span>
        <h2>
          <span className="manifest-line">Acquisition gets the first sale.</span>
          <span className="manifest-line"><em>Retention builds the business.</em></span>
        </h2>
        <p className="manifest-line">We connect customer data, channel strategy and sharp creative into one operating system for compounding growth.</p>
      </section>

      <section className="services-scroll" id="services" ref={servicesSection}>
        <div className="services-sticky">
          <div className="services-title shell">
            <span className="section-no">03 / WHAT WE BUILD</span>
            <h2>One connected<br /><em>retention system.</em></h2>
          </div>
          <div className="service-track" ref={servicesTrack}>
            {buildServices.map((service, index) => (
              <article className={`service-card service-card-${index + 1}`} key={service.name}>
                <div className="service-card-art"><i/><i/><i/><span className="service-card-icon"><img src={service.icon} alt="" width="24" height="24" /></span><b>{service.tag}</b></div>
                <span className="service-kicker">{service.kicker}</span>
                <h3>{service.href ? <a href={service.href}>{service.name}</a> : service.name}</h3>
                <p>{service.desc}</p>
                <div className="service-card-foot"><span>{service.tag}</span><b>{String(index + 1).padStart(2, "0")}</b></div>
              </article>
            ))}
          </div>
          <div className="scroll-cue shell"><span>SCROLL TO EXPLORE</span><i/></div>
        </div>
      </section>

      <section className="lifecycle" aria-label="Customer lifecycle" ref={lifecycleSection}>
        <div className="shell section-head"><span className="section-no">04 / LIFECYCLE</span><h2>Every message should<br />move the relationship.</h2></div>
        <div className="journey">
          {lifecycle.map((x,i)=><article key={x} style={{"--delay":`${i * 120}ms`} as React.CSSProperties}>
            <span>0{i+1}</span>
            <div className="journey-dot">{i===4 ? "↗":"+"}</div>
            <div className="journey-visual" aria-hidden="true">
              <div className="journey-orbit"><i/><i/></div>
              <b>{lifecycleIcons[i].main}</b>
              <small className="journey-badge badge-a">{lifecycleIcons[i].badges[0]}</small>
              <small className="journey-badge badge-b">{lifecycleIcons[i].badges[1]}</small>
            </div>
            <h3>{x}</h3>
            <p>{["A considered welcome turns intent into momentum.","Behavior signals guide the next useful interaction.","Relevance, timing and trust earn order number two.","Recognition makes your best customers feel known.","More value per customer creates healthier growth."][i]}</p>
          </article>)}
        </div>
      </section>

      <MaxApproach />

      {SHOW_WORK && (
      <section className="work shell" id="work" ref={workSection}>
        <div className="section-head row"><div><span className="section-no">05 / SELECTED OUTCOMES</span><h2>Retention in<br />the real world.</h2></div><p>Selected illustrative case-study content.<br />Replace with verified CMS data before publishing claims.</p></div>
        <div className="case-grid">
          {cases.map((c,i)=><article className={`case ${c.tone}`} style={{"--case-delay":`${i * 140}ms`} as React.CSSProperties} key={c.type}>
            <div className="case-top"><span>0{i+1} / {c.type}</span><Arrow /></div>
            <div className="case-brand"><b>{c.mark}</b><span>{c.brand}<small>ILLUSTRATIVE BRAND</small></span></div>
            <div className="case-art"><img src="/case-orbit.png" alt="" loading="lazy"/><i/><i/><strong>{c.mark}</strong></div>
            <div className="case-signal">{c.signal}<i>↗</i></div>
            <div className="case-tags">{c.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
            <b>{c.stat}</b><h3>{c.label}</h3><small>EDITABLE CMS CONTENT</small>
          </article>)}
        </div>
      </section>
      )}

      <section className="why" ref={whySection}>
        <div className="shell why-grid"><div className="why-intro"><span className="section-no">06 / WHY RETENTIONMAX</span><h2>Strategy that sees<br />the whole customer.</h2>
          <div className="why-visual" aria-hidden="true"><div className="why-orbit"><i/><i/><i/></div><b><img src="/max-logo.svg" alt="" width="285" height="100" /></b><span className="why-pop pop-order">02 / REPEAT ORDER</span><span className="why-pop pop-ltv">LTV ↗</span><span className="why-pop pop-signal">LIVE SIGNAL</span></div>
        </div>
          <div className="reasons">{[["01","◎","Channel agnostic","We choose the right moment and medium, not a favorite tool."],["02","↗","Commercially grounded","Every journey connects to repeat rate, margin or lifetime value."],["03","✦","Built to learn","A testing rhythm turns customer behavior into your advantage."]].map((r,i)=><article key={r[0]} style={{"--reason-delay":`${i * 150}ms`} as React.CSSProperties}><span>{r[0]}</span><b className="reason-icon">{r[1]}</b><div><h3>{r[2]}</h3><p>{r[3]}</p></div></article>)}</div>
        </div>
      </section>

      <RewardsSection />

      <section className="process shell" id="process" ref={processSection}>
        <div className="section-head"><span className="section-no">07 / HOW IT WORKS</span><h2>From signal<br />to system.</h2></div>
        <p className="process-intro">A practical path from scattered customer signals to an always-improving retention engine.</p>
        <div className="steps">{processSteps.map((step,i)=><Fragment key={step.n}><article tabIndex={0} style={{"--step-delay":`${i * 130}ms`} as React.CSSProperties}>
          <div className="step-top"><b>{step.n}</b><span>{step.duration}</span></div>
          <div className="step-line"><i style={{"--progress":`${(i+1)*25}%`} as React.CSSProperties}/></div>
          <div className={`step-chart${step.art ? ` step-art art-${step.art}` : ""}`} aria-hidden="true">{step.art ? <StepArt kind={step.art} /> : step.bars.map((bar,j)=><i key={j} style={{"--bar":`${bar}%`,"--bar-delay":`${i * 130 + j * 90}ms`} as React.CSSProperties}/>)}</div>
          <h3>{step.name}</h3><p>{step.desc}</p>
          <div className="step-detail"><span>WHAT YOU GET</span><p>{step.detail}</p><b>{step.output}<i>↗</i></b></div>
          <small>HOVER OR FOCUS FOR DETAILS</small>
        </article>{i < processSteps.length - 1 && <span className="flow-link" aria-hidden="true" style={{"--step-delay":`${i * 130 + 260}ms`} as React.CSSProperties}><i/></span>}</Fragment>)}</div>
      </section>

      <section className="integration">
        <span>PLUGS INTO YOUR STACK</span>
        <div className="logo-ribbons" aria-label="Technology integrations">
          <div className="logo-ribbon ribbon-lime"><div>{integrations.concat(integrations, integrations, integrations).map((x,i)=><b key={i}><i>◉</i>{x}</b>)}</div></div>
          <div className="logo-ribbon ribbon-pink"><div>{integrationsReversed.concat(integrationsReversed, integrationsReversed, integrationsReversed).map((x,i)=><b key={i}><i>✦</i>{x}</b>)}</div></div>
          <div className="logo-ribbon ribbon-blue"><div>{integrations.concat(integrations, integrations, integrations).map((x,i)=><b key={i}><i>◎</i>{x}</b>)}</div></div>
        </div>
      </section>

      {SHOW_MASTERCLASS && (
      <section className="masterclass shell" id="masterclass">
        <div className="course-art"><div className="course-orbit">RETENTION • REVENUE • RELATIONSHIPS •</div><b>R<span>M</span></b></div>
        <div className="course-copy"><span className="section-no">FREE MASTERCLASS / 38 MIN</span><h2>Why your customers<br />don’t come back.</h2><p>Learn the five lifecycle gaps quietly costing D2C brands repeat revenue—and the practical framework we use to fix them.</p>
          <div className="course-meta"><span><b>05</b> lifecycle gaps</span><span><b>01</b> practical framework</span><span><b>38</b> focused minutes</span></div>
          <a className="button light" href="#audit">Get free access <Arrow /></a>
        </div>
      </section>
      )}

      <TestimonialSlider items={testimonials} />

      <section className="audit" id="audit">
        <div className="shell audit-grid"><div className="audit-copy"><span className="section-no">09 / FREE RETENTION AUDIT</span><h2>Find the revenue<br />already in your<br /><em>customer base.</em></h2><p>We’ll assess your lifecycle, identify missed retention opportunities and share the clearest next moves. No generic deck. No hard sell.</p><div className="audit-badge"><b>FREE</b><span>Personalized<br />retention teardown</span></div></div>
          <AuditForm />
        </div>
      </section>

      <section className="final-cta shell"><span>READY WHEN YOU ARE</span><h2>Make the next<br />purchase <em>inevitable.</em></h2><a href="#audit" className="round-cta"><img src="/max-logo.svg" alt="Max" width="285" height="100" /><span>GROWTH <Arrow /></span></a></section>
      <Footer home />
      <RetentionChat />
    </main>
  );
}
