"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleDot, Factory, Menu, MessageCircle, MoveUpRight, PackageCheck, Printer, ShieldCheck, Sparkles, X } from "lucide-react";
import { imageUrl, navigation, portfolio, processSteps, products, services } from "@/data/site";

const easing = [0.22, 1, 0.36, 1] as const;

function getServiceWhatsAppUrl(serviceName: string) {
  const message = `Hello AMSG, I would like to know more about ${serviceName}. Please share details and pricing.`;
  return `https://wa.me/919811854415?text=${encodeURIComponent(message)}`;
}

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return <Link href="/" aria-label="AMSG — All Printing Solutions home" className={`brand ${inverse ? "brand-inverse" : ""}`}>
    <Image src="/amsg-logo.svg" alt="AMSG — All Printing Solutions" width={120} height={100} className="brand-logo" priority />
  </Link>;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <header className="site-header">
    <div className="topline"><div className="topline-inner"><span>Print that gives your brand a voice.</span><span className="topline-right"><span className="status-dot" /> A partner for your next print run</span></div></div>
    <nav className="navbar container" aria-label="Main navigation">
      <BrandMark />
      <div className="desktop-nav">{navigation.map(item => <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>)}</div>
      <Link href="/contact#quote" className="button button-dark nav-cta">Get a quote <ArrowUpRight size={15} /></Link>
      <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <X /> : <Menu />}</button>
    </nav>
    <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}>
      <div className="mobile-menu-inner">{navigation.map((item, index) => <motion.div key={item.href} initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .035 }}><Link href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={16} /></Link></motion.div>)}<Link href="/contact#quote" className="button button-dark mobile-quote" onClick={() => setOpen(false)}>Get a quote <ArrowUpRight size={16} /></Link></div>
    </motion.div>}</AnimatePresence>
  </header>;
}

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={reduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .68, delay, ease: easing }}>{children}</motion.div>;
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) { return <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span />{children}</div>; }

export function SectionTitle({ eyebrow, title, copy, light = false, centered = false }: { eyebrow: string; title: React.ReactNode; copy?: string; light?: boolean; centered?: boolean }) {
  return <div className={`section-title ${light ? "section-title-light" : ""} ${centered ? "section-title-centered" : ""}`}><Eyebrow light={light}>{eyebrow}</Eyebrow><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

export function Photo({ id, alt, className = "", priority = false, width = 1200 }: { id: string; alt: string; className?: string; priority?: boolean; width?: number }) {
  const src = id.startsWith("/") ? id : imageUrl(id, width);
  return <Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1200px) 60vw, 50vw" className={`photo ${className}`} priority={priority} unoptimized />;
}

export function Hero() {
  return <section className="hero container">
    <div className="hero-copy"><Reveal><Eyebrow>Printing made thoughtful</Eyebrow><h1>Bringing brands<br />to life through <span>printing.</span></h1><p className="hero-intro">From printing to finished work — <span className="hero-service">Book printing</span>, <span className="hero-service">Tag printing</span>, <span className="hero-service">Hardbound boxes</span>, <span className="hero-service">Hardbound &amp; cotton books</span>, <span className="hero-service">Banner printing</span>, <span className="hero-service">Diary printing</span>, <span className="hero-service">Calendar printing</span> and more. We create premium packaging and complete commercial printing solutions for your brand.</p><div className="hero-actions"><Link href="/contact#quote" className="button button-dark">Let’s talk about your project <ArrowUpRight size={16} /></Link><Link href="/services" className="button button-text">Explore our services <ArrowDownRight size={17} /></Link></div></Reveal><Reveal delay={.15}><div className="hero-proof"><div className="avatar-stack"><span>A</span><span>M</span><span>S</span></div><p><strong>From first idea to finished print.</strong><br />A considered partner for every detail.</p><span className="proof-arrow"><ArrowDownRight size={18} /></span></div></Reveal></div>
    <div className="hero-visual"><div className="hero-image-wrap"><Image src="/hero10.jpeg" alt="AMSG printed circular brand stickers arranged for production" fill sizes="(max-width: 650px) 100vw, (max-width: 1200px) 45vw, 560px" className="photo" priority /><div className="image-overlay" /><div className="hero-image-label"><span className="label-line" /> Production, with precision <span>01 — 04</span></div></div><div className="hero-caption"><span>Good work, made real.</span><span>Built around your brief <MoveUpRight size={14} /></span></div><div className="cmyk-badge" aria-label="CMYK inspired color mark"><span>C</span><span>M</span><span>Y</span><span>K</span></div><div className="hero-note"><Sparkles size={14} /> Thoughtfully made. Ready to be seen.</div></div>
    <div className="hero-bottom"><span>Scroll to discover</span><span className="scroll-rule" /><span>01 / 06</span></div>
  </section>;
}

export function TrustStrip() {
  return <section className="trust-strip"><div className="container trust-inner"><div className="trust-intro"><span className="trust-mark">A</span><p>Good print starts with<br /><strong>good collaboration.</strong></p></div><div className="trust-item"><span className="trust-number">01</span><span>In-house<br />production setup</span></div><div className="trust-item"><span className="trust-number">02</span><span>Quality-led<br />print process</span></div><div className="trust-item"><span className="trust-number">03</span><span>Solutions tailored<br />to your brief</span></div><span className="trust-disclaimer">Capabilities shown; company statistics intentionally omitted until verified.</span></div></section>;
}

export function AboutSection() {
  return <section className="section about-section container" id="about"><div className="about-grid"><Reveal className="about-visual"><div className="about-image"><Image src="/print.jpeg" alt="Custom printed packaging cartons with branded labels and folded boxes" fill sizes="(max-width: 650px) 100vw, 48vw" className="photo" priority={false} /><span className="image-index">AMSG <i>—</i> THE MAKING OF IT</span></div><div className="about-stamp"><span>Print<br />with<br />purpose.</span><ArrowDownRight size={18} /></div></Reveal><Reveal className="about-copy" delay={.12}><Eyebrow>Who we are</Eyebrow><h2>Custom packaging.<br /><span>Printed with</span><br />precision.</h2><p>AMSG – All Printing Solutions creates custom printed packaging that brings product identity and brand presentation together. From cartons and sleeves to labels and boxed formats, we focus on clear detailing, consistent finishing and packaging made for real use.</p><ul className="check-list"><li><Check /> Custom carton printing</li><li><Check /> Branded labels and sleeves</li><li><Check /> Consistent print finishing</li><li><Check /> Packaging tailored to your brief</li></ul><Link href="/about" className="button button-outline">Discover our company <ArrowUpRight size={15} /></Link></Reveal></div></section>;
}

export function ServicesSection({ compact = false }: { compact?: boolean }) {
  const officePrintTitles = ["Visiting cards", "Envelopes", "Letterheads", "Notebooks", "Pamphlets & brochures"];
  const shown = compact
    ? [...services.slice(0, 3), ...services.filter(service => officePrintTitles.includes(service.title))]
    : services;
  return <section className="section services-section"><div className="container"><div className="section-head-row"><SectionTitle eyebrow="What we do" title={<>Print solutions for<br /><em>every impression.</em></>} copy="From packaging and labels to visiting cards, stationery, brochures and everyday business print, bring us your idea and we’ll help shape what comes next." /><Link href="/services" className="button button-outline desktop-only">Explore all services <ArrowUpRight size={15} /></Link></div><div className="service-grid">{shown.map((service, i) => <Reveal key={service.title} delay={i * .06}><a href={getServiceWhatsAppUrl(service.title)} target="_blank" rel="noreferrer" className="service-card" aria-label={`Ask on WhatsApp about ${service.title}`}><div className="service-image"><Photo id={service.image} alt={`${service.title} — illustrative placeholder image`} width={800} /><span className="service-counter">0{i + 1}</span><span className="service-arrow"><ArrowUpRight size={18} /></span></div><div className="service-meta"><span>{service.category}</span><span>Ask on WhatsApp <ArrowUpRight size={13} /></span></div><h3>{service.title}</h3><p>{service.description}</p></a></Reveal>)}</div><div className="placeholder-note">Service list reflects the requested offering and should be confirmed by AMSG before publication.</div>{compact && <Link href="/services" className="button button-outline mobile-only">Explore all services <ArrowUpRight size={15} /></Link>}</div></section>;
}

export function ProductsSection({ compact = false }: { compact?: boolean }) {
  const shown = compact ? products.slice(0, 4) : products;
  return <section className="section products-section"><div className="container"><div className="section-head-row"><SectionTitle eyebrow="Made to make a mark" title={<>A closer look at<br /><em>what we can print.</em></>} copy="Explore a few of the print formats AMSG can help bring to life. Every project starts with your goals and specifications." /><Link href="/products" className="button button-text desktop-only">View product range <ArrowUpRight size={15} /></Link></div><div className="product-grid">{shown.map((product, i) => <Reveal key={product.title} className={`product-tile product-${product.size}`} delay={i * .05}><a href={getServiceWhatsAppUrl(product.title)} target="_blank" rel="noreferrer" className="product-link" aria-label={`Ask on WhatsApp about ${product.title}`}><div className="product-image"><Photo id={product.image} alt={`${product.title} — illustrative placeholder image`} width={950} /><span className="product-category">{product.category}</span><span className="product-open"><ArrowUpRight size={17} /></span></div><div className="product-title"><h3>{product.title}</h3><span>0{i + 1}</span></div></a></Reveal>)}</div><p className="placeholder-note">Product photography is illustrative only; replace with verified AMSG product photography.</p></div></section>;
}

export function InfrastructureSection() {
  const panels = [
    { number: "01", name: "Print in progress", img: "photo-1565043666747-69f6646db940", desc: "Production equipment and process" },
    { number: "02", name: "Detail matters", img: "photo-1581091226825-a6a2a5aee158", desc: "People and quality at work" },
    { number: "03", name: "Ready to take shape", img: "photo-1607082349566-187342175e2f", desc: "Printed packaging concept" },
  ];
  return <section className="infrastructure-section"><div className="container"><div className="infra-heading"><Reveal><Eyebrow light>Made under one roof</Eyebrow><h2>Powered by our own<br /><em>printing infrastructure.</em></h2></Reveal><Reveal delay={.1}><p>Our in-house printing setup enables us to manage production with attention to quality, precision and consistency. From process to final inspection, we keep the details in focus.</p><Link href="/infrastructure" className="button button-light">Explore our infrastructure <ArrowUpRight size={15} /></Link></Reveal></div><div className="infra-track">{panels.map((panel, i) => <Reveal className={`infra-card infra-card-${i + 1}`} key={panel.number} delay={i * .08}><div className="infra-photo"><Photo id={panel.img} alt={`${panel.desc} — illustrative placeholder, replace with verified AMSG image`} width={1000} /><span className="infra-photo-tag">{panel.number} / 03</span></div><div className="infra-card-caption"><div><span>{panel.desc}</span><h3>{panel.name}</h3></div><ArrowUpRight size={18} /></div></Reveal>)}</div><div className="infra-bottom"><span><Factory size={16} /> In-house production infrastructure</span><span>Facility and machine photos are illustrative placeholders.</span></div></div></section>;
}

const benefits = [
  { icon: Factory, title: "In-house production", text: "A production setup that helps keep the work connected from brief to print." },
  { icon: Printer, title: "Professional print solutions", text: "A considered approach to the print details that represent your brand." },
  { icon: ShieldCheck, title: "Quality-focused work", text: "Careful attention to consistency and finish throughout the process." },
  { icon: Sparkles, title: "Custom print options", text: "Solutions shaped around your artwork, format and project requirements." },
  { icon: PackageCheck, title: "Bulk order support", text: "Support for larger commercial requirements and planned print runs." },
  { icon: CircleDot, title: "Multiple solutions, one roof", text: "Packaging and commercial print options in one collaborative place." },
];
export function WhyChooseUs() {
  return <section className="section why-section"><div className="container"><div className="why-heading"><SectionTitle eyebrow="The AMSG difference" title={<>Built around the<br /><em>way you work.</em></>} copy="A reliable print partner makes the whole process feel clearer. Here’s what you can expect from working with AMSG." /><div className="why-side-note"><span className="note-accent" />The right details make<br />a lasting impression.</div></div><div className="benefit-grid">{benefits.map((benefit, i) => { const Icon = benefit.icon; return <Reveal key={benefit.title} delay={i * .05}><div className="benefit-card"><span className="benefit-icon"><Icon size={20} strokeWidth={1.6} /></span><span className="benefit-number">0{i + 1}</span><h3>{benefit.title}</h3><p>{benefit.text}</p></div></Reveal>; })}</div></div></section>;
}

export function PortfolioSection({ preview = false }: { preview?: boolean }) {
  const filters = ["All work", "Packaging", "Labels & Stickers", "Promotional Printing", "Commercial Printing"];
  const [filter, setFilter] = useState(filters[0]);
  const [active, setActive] = useState<number | null>(null);
  const items = (filter === "All work" ? portfolio : portfolio.filter(item => item.category === filter)).slice(0, preview ? 3 : undefined);
  const current = active === null ? null : portfolio[active];
  const setByItem = (item: (typeof portfolio)[number]) => setActive(portfolio.findIndex(x => x.title === item.title));
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (active === null) return; if (event.key === "Escape") setActive(null); if (event.key === "ArrowRight") setActive(v => v === null ? null : (v + 1) % portfolio.length); if (event.key === "ArrowLeft") setActive(v => v === null ? null : (v - 1 + portfolio.length) % portfolio.length); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [active]);
  useEffect(() => { document.body.style.overflow = active !== null ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [active]);
  return <section className="section portfolio-section"><div className="container"><div className="section-head-row"><SectionTitle eyebrow="Selected work" title={<>Ideas, made<br /><em>tangible.</em></>} copy="A glimpse at the kinds of print projects we can help shape. These visuals are concepts, not commissioned AMSG portfolio work." /><Link href="/portfolio" className="button button-outline desktop-only">See all concepts <ArrowUpRight size={15} /></Link></div><div className="portfolio-filter" role="group" aria-label="Filter projects">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={filter === f ? "filter-active" : ""} aria-pressed={filter === f}>{f}</button>)}</div><div className="portfolio-grid">{items.map((item, i) => <Reveal className={`portfolio-item portfolio-item-${i + 1}`} key={item.title} delay={i * .05}><button className="portfolio-image" onClick={() => setByItem(item)} aria-label={`View ${item.title}`}><Photo id={item.image} alt={`${item.title}, concept image — replace with real AMSG project photography`} width={1000} /><span className="portfolio-zoom"><ArrowUpRight size={18} /></span><span className="portfolio-concept">Concept image</span></button><div className="portfolio-caption"><div><span>{item.category}</span><h3>{item.title}</h3></div><button onClick={() => setByItem(item)} aria-label={`View details for ${item.title}`}><ArrowUpRight size={17} /></button></div></Reveal>)}</div><p className="placeholder-note">No verified AMSG portfolio images were supplied. All gallery visuals are temporary concepts and must be replaced before presenting as company work.</p>{preview && <Link href="/portfolio" className="button button-outline mobile-only">See all concepts <ArrowUpRight size={15} /></Link>}</div>
    <AnimatePresence>{current && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setActive(null); }}><motion.div className="lightbox-panel" initial={{ y: 20, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: .98 }}><button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close gallery"><X /></button><div className="lightbox-photo"><Photo id={current.image} alt={`${current.title} concept`} width={1600} /></div><div className="lightbox-info"><div><span>{current.category} · Concept image</span><h3>{current.title}</h3></div><div className="lightbox-controls"><button onClick={() => setActive(v => v === null ? null : (v - 1 + portfolio.length) % portfolio.length)} aria-label="Previous project"><ArrowLeft /></button><button onClick={() => setActive(v => v === null ? null : (v + 1) % portfolio.length)} aria-label="Next project"><ArrowRight /></button></div></div></motion.div></motion.div>}</AnimatePresence>
  </section>;
}

export function ProcessSection() {
  return <section className="section process-section"><div className="container"><div className="section-head-row"><SectionTitle eyebrow="Simple by design" title={<>A clear path from<br /><em>brief to delivery.</em></>} copy="A collaborative process helps your print project move forward with fewer surprises and clear next steps." /><span className="process-side">Four steps. One shared goal.<br />Print you feel good about.</span></div><div className="process-grid">{processSteps.map((step, i) => <Reveal key={step.number} delay={i * .06}><div className="process-step"><span className="process-number">{step.number}</span><span className="process-dot" /><h3>{step.title}</h3><p>{step.text}</p></div></Reveal>)}</div></div></section>;
}

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState("");
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("Your details look complete, but this website is not connected to an enquiry system. Nothing has been sent. Please contact AMSG directly once verified contact details are added.");
  }
  return <form className={`quote-form ${compact ? "quote-form-compact" : ""}`} onSubmit={handleSubmit} noValidate>
    <div className="form-grid"><label>Full name <span>*</span><input name="name" autoComplete="name" required minLength={2} placeholder="Your name" /></label><label>Company name<input name="company" autoComplete="organization" placeholder="Your company" /></label><label>Phone number <span>*</span><input name="phone" type="tel" autoComplete="tel" required minLength={7} placeholder="Your phone number" /></label><label>Email address <span>*</span><input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label><label>Printing service <span>*</span><span className="select-wrap"><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(item => <option key={item.title}>{item.title}</option>)}</select><ChevronDown size={16} /></span></label><label>Approximate quantity<input name="quantity" placeholder="e.g. 2,000 pieces" /></label><label className="form-wide">Project description <span>*</span><textarea name="description" required minLength={10} rows={4} placeholder="Tell us a little about your project, timeline and requirements…" /></label><label className="form-wide upload-label">Upload artwork <small>Optional · PDF, JPG or PNG</small><input type="file" name="artwork" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" /></label></div>
    <div className="form-submit-row"><button type="submit" className="button button-dark">Request a quote <ArrowUpRight size={15} /></button><p>Required fields are marked <span>*</span>. Enquiries are not transmitted until a backend is connected.</p></div>{status && <p role="status" className="form-status"><CircleDot size={16} />{status}</p>}
  </form>;
}

export function ContactCta() {
  return <section className="contact-cta"><div className="container cta-inner"><div><Eyebrow light>Have something in mind?</Eyebrow><h2>Let’s make your<br /><em>next print project</em><br />a good one.</h2></div><div className="cta-side"><p>Tell us what you’re looking to create. We’ll help you explore the right print solution for your brief.</p><Link href="/contact#quote" className="button button-light">Start an enquiry <ArrowUpRight size={16} /></Link><span className="cta-note">Contact details and enquiry handling to be configured by AMSG.</span></div><span className="cta-cross" aria-hidden="true">✳</span></div></section>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand-col"><BrandMark inverse /><p>Print solutions with care, clarity and a focus on bringing your brand to life.</p></div><div className="footer-links"><div><span className="footer-label">Explore</span>{navigation.slice(0, 4).map(n => <Link key={n.href} href={n.href}>{n.label}</Link>)}</div><div><span className="footer-label">More</span>{navigation.slice(4).map(n => <Link key={n.href} href={n.href}>{n.label}</Link>)}</div><div className="footer-contact"><span className="footer-label">Say hello</span><a href="tel:+919811854415">+91 98118 54415</a><a href="https://wa.me/919811854415?text=Hello%20AMSG%2C%20I%27d%20like%20to%20discuss%20a%20printing%20project." target="_blank" rel="noreferrer" className="footer-contact-link">WhatsApp us <ArrowUpRight size={14} /></a><span>Business email and office address to be confirmed</span><Link href="/contact" className="footer-contact-link">Contact page <ArrowUpRight size={14} /></Link></div></div></div><div className="footer-cmyk"><i /><i /><i /><i /></div><div className="footer-bottom"><span suppressHydrationWarning>© {new Date().getFullYear()} AMSG – All Printing Solutions. All rights reserved.</span><span>Designed for the things worth printing. <ArrowUpRight size={13} /></span></div></div></footer>;
}

export function PrintAssistant() {
  const whatsappUrl = "https://wa.me/919811854415?text=" + encodeURIComponent("Hello AMSG, I would like to discuss a printing project. Please share details.");

  return <div className="assistant-widget">
    <a className="assistant-launcher" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with AMSG on WhatsApp">
      <span className="assistant-launcher-icon"><MessageCircle size={21} /></span>
      <span className="assistant-launcher-label">WhatsApp print help</span>
      <span className="assistant-online-dot" />
    </a>
  </div>;
}

export function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: React.ReactNode; copy: string }) {
  return <section className="page-intro container"><Reveal><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{copy}</p><div className="page-intro-bottom"><span>AMSG — All Printing Solutions</span><span>Thoughtful print. Made with care. <ArrowDownRight size={15} /></span></div></Reveal></section>;
}
