import { useEffect, useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import { content } from '../data/content';
import { faqs } from '../data/faq';
import { futurePricing, offerComparison, valueBreakdown } from '../data/pricing';
import { naira, siteConfig } from '../data/siteConfig';
import { CTA, CtaNote, Eyebrow, Headline, HowToJoin, Paras, Picture, PriceTag, Rich } from '../components/ui';
import { BonusSpines, FoundingPass, TwoVsThirty, VideoReel } from '../components/Visuals';

/* 20 — Meet the author */
export function Author() {
  const c = content.author;
  return (
    <section className="section light author" id="author" aria-labelledby="author-title">
      <div className="wrap split split-media-left author-grid">
        <div className="split-media author-media">
          <figure className="frame author-portrait depth-img" data-reveal="image" data-depth="0.06">
            <span className="depth-clip"><Picture name="author/dan-arubasa-1" alt="Dan Arubasa, author of THE MONEY GAME." sizes="(min-width: 960px) 36vw, 90vw" /></span>
          </figure>
          <figure className="author-inset tilt-glare" data-reveal="image" data-tilt="10">
            <Picture name="author/dan-arubasa-3" alt="Dan Arubasa." sizes="(min-width: 960px) 14vw, 38vw" />
          </figure>
        </div>
        <div className="split-copy">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Headline id="author-title" lines={c.headline} className="h1" />
          <p className="caps author-role" data-reveal>
            {c.role}
          </p>
          <div className="prose" data-reveal>
            <Paras items={c.body} />
          </div>
          {c.biography.length > 0 && (
            <div className="prose author-bio" data-reveal>
              <Paras items={c.biography} />
            </div>
          )}
          <blockquote className="author-quote" data-reveal>
            <p className="display">{c.quote}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

/* 21 — The complete founding package */
export function CompletePackage() {
  const c = content.complete;
  return (
    <section className="section dark ambient grain complete" id="register" aria-labelledby="complete-title">
      <div className="wrap">
        <div className="complete-head">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Headline id="complete-title" lines={c.headline} className="h1" />
          <p className="lede" data-reveal>
            {c.lead}
          </p>
        </div>
        <div className="bundle-stage" data-reveal="fade" aria-hidden="true">
          <div className="bundle-hero" data-tilt="10">
            <Picture name="products/book-cutout" alt="" className="bundle-book" sizes="(min-width: 960px) 30vw, 70vw" />
          </div>
          <div className="bundle-side">
            <BonusSpines />
            <VideoReel />
          </div>
        </div>
        <p className="sr-only">
          The package shown: THE MONEY GAME book, the ten bonus eBooks and the thirty explainer videos.
        </p>
        <div className="complete-grid">
          <div className="complete-lists">
            {[c.main, c.bonus].map((g, i) => (
              <div className="complete-group" key={i} data-reveal>
                <h3 className="caps complete-group-title">{g.title}</h3>
                {'name' in g && <p className="serif-italic complete-name">{String(g.name)}</p>}
                <ul className="check-list">
                  {g.items.map((t, j) => (
                    <li key={j}>
                      <Check size={16} strokeWidth={1.6} aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="small complete-value">{g.value}</p>
              </div>
            ))}
            <div className="complete-group" data-reveal>
              <h3 className="caps complete-group-title">{c.privileges.title}</h3>
              <ul className="check-list">
                {c.privileges.items.map((t, j) => (
                  <li key={j}>
                    <Check size={16} strokeWidth={1.6} aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="value-card plate" data-reveal>
            <table className="table table-value">
              <caption className="sr-only">Value breakdown</caption>
              <thead>
                <tr>
                  <th scope="col">What you receive</th>
                  <th scope="col" className="num">
                    Stated value
                  </th>
                </tr>
              </thead>
              <tbody>
                {valueBreakdown.map((r, i) => (
                  <tr key={i} className={r.strong ? 'strong' : undefined}>
                    <td>{r.item}</td>
                    <td className={`num ${r.value.startsWith('₦') ? 'serif-cell' : 'value-word'}`}>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="small value-clarify">{c.clarification}</p>
            <hr className="rule-gold value-rule" />
            <div className="two-chapters" aria-label="What the same ₦10,000 buys">
              <div className="two-ch-now">
                <p className="caps">Today, during the founding offer</p>
                <p className="two-ch-big">{naira(siteConfig.registrationPrice)}</p>
                <p className="small">All 30 chapters, all 30 explainer videos and the 10 bonus eBooks.</p>
              </div>
              <div className="two-ch-later">
                <p className="caps">After the founding allocations close</p>
                <p className="two-ch-big">{naira(siteConfig.registrationPrice)}</p>
                <p className="small">
                  Only {Math.floor(siteConfig.registrationPrice / siteConfig.futureChapterPrice)} chapters, at {naira(siteConfig.futureChapterPrice)} each with their videos.
                </p>
              </div>
            </div>
            <div className="value-price">
              <span className="value-price-amount">{naira(siteConfig.registrationPrice)}</span>
              <span className="caps">One-time founding registration</span>
            </div>
            <p className="display value-closer">{c.closer}</p>
            <CTA className="btn-block" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 22 — Why register now? */
export function RegisterNow() {
  const c = content.registerNow;
  return (
    <section className="section light register-now" aria-labelledby="registernow-title">
      <div className="wrap">
        <div className="rn-head">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="registernow-title" lines={c.headline} className="h1" />
            <p className="display rn-sub" data-reveal>
              {c.subheadline}
            </p>
          </div>
          <TwoVsThirty />
        </div>
        <div className="rn-grid">
          <div className="prose" data-reveal>
            <Paras items={c.body} />
            <ol className="rn-allocations">
              {c.allocations.map((a, i) => (
                <li key={i}>
                  <span className="rn-alloc-num">{String(i + 1).padStart(2, '0')}</span>
                  {a}
                </li>
              ))}
            </ol>
            <p>
              <strong>{c.closes}</strong>
            </p>
            <h3 className="display h3 rn-after-title">{c.afterTitle}</h3>
            <Paras items={c.after} />
          </div>
          <div className="rn-tables" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <table className="table rn-future">
              <caption className="caps">Future chapter-by-chapter pricing</caption>
              <thead>
                <tr>
                  <th scope="col">Chapters and videos</th>
                  <th scope="col" className="num">
                    Future price
                  </th>
                </tr>
              </thead>
              <tbody>
                {futurePricing.map((r) => (
                  <tr key={r.chapters} className={r.chapters === 30 ? 'strong' : undefined}>
                    <td data-label="Chapters and videos">{r.chapters}</td>
                    <td data-label="Future price" className="num serif-cell">
                      {r.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rn-contrast" data-reveal>
          <p className="caps rn-maths">{c.maths}</p>
          <div className="rn-figures">
            <div className="rn-fig rn-fig-now">
              <span className="rn-fig-amount">{naira(siteConfig.registrationPrice)}</span>
              <span className="caps">All 30 chapters and 30 videos, founding offer</span>
            </div>
            <span className="rn-vs serif-italic" aria-hidden="true">
              or
            </span>
            <div className="rn-fig rn-fig-later">
              <span className="rn-fig-amount">{naira(siteConfig.futureCompletePrice)}</span>
              <span className="caps">The same 30 chapters and videos, bought one by one later</span>
            </div>
          </div>
        </div>

        <div className="rn-grid rn-grid-2">
          <div className="prose" data-reveal>
            <Paras items={c.mathsBody} />
            <ul className="dot-list">
              {c.miss.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
            <Paras items={c.still} />
          </div>
          <div data-reveal style={{ ['--d' as string]: '120ms' }}>
            <table className="table table-stack rn-compare">
              <caption className="caps">What the same ₦10,000 gets you</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Founding offer</th>
                  <th scope="col">After allocations close</th>
                </tr>
              </thead>
              <tbody>
                {offerComparison.map((r) => (
                  <tr key={r.feature}>
                    <td data-label="Feature">{r.feature}</td>
                    <td data-label="Founding offer" className="rn-yes">
                      {r.founding}
                    </td>
                    <td data-label="After allocations close" className="rn-no">
                      {r.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rn-close">
          <p className="lede rn-decision" data-reveal>
            {c.decision}
          </p>
          <Headline lines={[c.closer]} as="p" className="statement rn-closer" />
          <p className="serif-italic rn-last" data-reveal>
            {c.last}
          </p>
          <HowToJoin />
          <div className="cta-row" data-reveal>
            <CTA />
            <PriceTag />
          </div>
        </div>
      </div>
    </section>
  );
}

/* 23 — The final invitation */
export function Invitation() {
  const c = content.invitation;
  return (
    <section className="section burgundy-fade invitation" aria-labelledby="invitation-title">
      <div className="wrap">
        <div className="inv-grid">
          <div className="inv-copy">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="invitation-title" lines={c.headline} className="h1" />
            <div className="prose prose-tall inv-body" data-reveal>
              <Paras items={c.body} />
            </div>
          </div>
          <figure className="inv-media frame depth-img" data-reveal="image" data-depth="0.06">
            <span className="depth-clip"><Picture name="author/dan-arubasa-2" alt="Dan Arubasa, author of THE MONEY GAME." sizes="(min-width: 960px) 34vw, 90vw" /></span>
          </figure>
        </div>
        <Headline lines={c.emphasis} as="p" className="statement inv-emphasis" />
        <ul className="inv-starts">
          {c.starts.map((s, i) => (
            <li key={i} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              {s}
            </li>
          ))}
        </ul>
        <div className="inv-offer plate" data-reveal>
          <p className="display inv-waiting">{c.waiting}</p>
          <div className="inv-cols">
          <div>
          <p className="caps inv-package">{c.package}</p>
          <ul className="check-list">
            {c.plus.map((t, i) => (
              <li key={i}>
                <Check size={16} strokeWidth={1.6} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          </div>
          <div>
          <p className="display inv-allfor">{c.allFor}</p>
          <p className="caps inv-ways-title">{c.waysTitle}</p>
          <ol className="inv-ways">
            {c.ways.map((w, i) => (
              <li key={i}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {w}
              </li>
            ))}
          </ol>
          <div className="cta-row">
            <CTA />
            <PriceTag />
          </div>
          </div>
          </div>
          <p className="serif-italic inv-welcome">{c.welcome}</p>
        </div>
      </div>
    </section>
  );
}

/* 24 — Frequently asked questions */
export function Faq() {
  const c = content.faq;
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <section className="section light faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <div className="faq-sticky">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="faq-title" lines={c.headline} className="h1" />
            <div className="faq-mark" aria-hidden="true" data-reveal>
              <span className="faq-mark-q">?</span>
              <span className="faq-mark-grid">
                {faqs.map((_, i) => (
                  <span key={i}>{String(i + 1).padStart(2, '0')}</span>
                ))}
              </span>
            </div>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={i}>
                <h3 className="faq-q">
                  <button type="button" className="acc-trigger" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => toggle(i)}>
                    <span className="faq-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-q-text">{f.question}</span>
                    <span className="acc-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className={`acc-panel ${isOpen ? 'open' : ''}`} id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <div className="faq-a">
                      {f.answer.split('\n').map((p, j) => (
                        <p key={j}>
                          <Rich text={p} />
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 25 — Final product and registration */
export function FinalCTA() {
  const c = content.final;
  return (
    <section className="section dark ambient grain final" id="final" aria-labelledby="final-title">
      <div className="wrap final-grid">
        <div className="final-media" data-reveal="image">
          <FoundingPass />
        </div>
        <div className="final-copy">
          <Headline id="final-title" lines={c.headline} className="h-hero" />
          <p className="serif-italic final-sub" data-reveal>
            {c.subtitle}
          </p>
          <ul className="final-items" data-reveal>
            {c.items.map((t, i) => (
              <li key={i}>
                <span className="diamond" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <div className="final-price" data-reveal>
            <PriceTag />
          </div>
          <div data-reveal>
            <CTA className="btn-large" where="final">Yes, I want the complete Money Game package</CTA>
          </div>
          <CtaNote className="final-cta-note" />
          <p className="small final-join" data-reveal>
            {c.join}
          </p>
        </div>
      </div>
      <p className="wrap final-closer caps" data-reveal>
        {c.closer}
      </p>
    </section>
  );
}

/* 26 — Footer */
export function Footer() {
  const p = siteConfig.policies;
  const links = [
    { href: p.privacy, label: 'Privacy policy' },
    { href: p.terms, label: 'Terms and conditions' },
    { href: p.refund, label: 'Refund policy' },
    { href: p.affiliateTerms, label: 'Affiliate terms' },
  ].filter((l) => l.href);
  const year = new Date().getFullYear();
  return (
    <footer className="footer dark">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <p className="footer-mark">The Money Game</p>
          <p className="caps footer-by">By {siteConfig.author}</p>
          <p className="caps footer-slogan">{siteConfig.slogan}</p>
        </div>
        <div className="footer-links">
          {(siteConfig.supportEmail || siteConfig.whatsappNumber) && (
            <ul className="footer-contact">
              {siteConfig.supportEmail && (
                <li>
                  <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
                </li>
              )}
              {siteConfig.whatsappNumber && (
                <li>
                  <a href={`https://wa.me/${String(siteConfig.whatsappNumber).replace(/\D/g, '')}`} rel="noopener">
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          )}
          {links.length > 0 && (
            <ul className="footer-policies">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          )}
          <a href="#top" className="text-link footer-top">
            Back to top <ArrowUp size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p className="small">{content.footerDisclaimer}</p>
        <p className="small">
          &copy; {year} The Money Game. {siteConfig.author}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* Sticky mobile registration bar: shows after the hero, hides while the registration section is on screen. */
export function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('top');
    const register = document.getElementById('register');
    const footer = document.querySelector('footer');
    const final = document.getElementById('final');
    if (!hero || !('IntersectionObserver' in window)) return;
    let pastHero = false;
    let inRegister = false;
    let inFooter = false;
    let inFinal = false;
    const update = () => setShow(pastHero && !inRegister && !inFooter && !inFinal);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) pastHero = !e.isIntersecting;
        else if (e.target === register) inRegister = e.isIntersecting;
        else if (e.target === footer) inFooter = e.isIntersecting;
        else if (e.target === final) inFinal = e.isIntersecting;
      });
      update();
    });
    io.observe(hero);
    if (register) io.observe(register);
    if (footer) io.observe(footer);
    if (final) io.observe(final);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`sticky-bar ${show ? 'is-shown' : ''}`} aria-hidden={!show} inert={!show}>
      <div className="sticky-price">
        <b>{naira(siteConfig.registrationPrice)}</b>
        <small>One-time registration</small>
      </div>
      <p className="sticky-what">THE MONEY GAME: 30 chapters, 30 explainer videos and 10 bonus eBooks</p>
      <CTA className="sticky-cta" where="sticky">Get it for ₦10,000</CTA>
    </div>
  );
}
