import { useEffect, useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import { content } from '../data/content';
import { faqs } from '../data/faq';
import { naira, siteConfig } from '../data/siteConfig';
import { CTA, CtaNote, Paras, Picture, Rich } from '../components/ui';
import { hasImage, Kicker, pad, Photo, Title } from './common';

/* The final invitation. */
export function Invitation() {
  const c = content.invitation;
  const photo = hasImage('images/final-family');
  return (
    <section className={`rd-section rd-champagne rd-invite ${photo ? 'has-photo' : ''}`} aria-labelledby="invite-title">
      <Photo name="images/final-family" alt="A family relaxing together at home in the afternoon light." sizes="100vw" className="rd-invite-photo" />
      <div className="rd-wrap rd-invite-grid">
        <div className="rd-invite-head">
          <Kicker>{c.eyebrow}</Kicker>
          <Title id="invite-title" lines={c.emphasis} />
          <ul className="rd-starts">
            {c.starts.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="rd-invite-body">
          <p className="rd-invite-lead">
            <Rich text={c.headline.join(' ').replace(/\*/g, '')} />
          </p>
          <div className="rd-prose">
            <Paras items={c.body} />
          </div>
          <div className="rd-invite-offer">
            <p className="rd-invite-waiting">{c.waiting}</p>
            <p className="rd-format">{c.package}</p>
            <ul className="rd-checks">
              {c.plus.map((t) => (
                <li key={t}>
                  <Check size={15} strokeWidth={1.6} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="rd-invite-allfor">{c.allFor}</p>
            <p className="rd-field-label">{c.waysTitle}</p>
            <ol className="rd-alloc">
              {c.ways.map((w, i) => (
                <li key={w}>
                  <span>0{i + 1}</span>
                  {w}
                </li>
              ))}
            </ol>
            <CTA where="invitation" />
            <p className="rd-quiet-italic">{c.welcome}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Questions, answered plainly. */
export function Faq() {
  const c = content.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="rd-section rd-porcelain rd-faq" id="faq" aria-labelledby="faq-title">
      <div className="rd-wrap rd-faq-grid">
        <div>
          <Kicker>{c.eyebrow}</Kicker>
          <Title id="faq-title" lines={c.headline} className="rd-title-md" />
        </div>
        <div className="rd-faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={`rd-faq-item ${isOpen ? 'is-open' : ''}`} key={i}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`rd-faq-${i}`} id={`rd-faq-q-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    <span className="rd-faq-n">{pad(i + 1)}</span>
                    <span className="rd-faq-q">{f.question}</span>
                    <span className="rd-pm" aria-hidden="true" />
                  </button>
                </h3>
                <div className="rd-faq-a" id={`rd-faq-${i}`} role="region" aria-labelledby={`rd-faq-q-${i}`}>
                  <div>
                    {f.answer.split('\n').map((p, j) => (
                      <p key={j}>
                        <Rich text={p} />
                      </p>
                    ))}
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

/* The final product presentation. */
export function Final() {
  const c = content.final;
  return (
    <section className="rd-section rd-dark rd-final" id="final" aria-labelledby="final-title">
      <div className="rd-wrap rd-final-grid">
        <figure className="rd-final-media" data-reveal="image">
          <Picture name="products/bundle-cutout" alt="THE MONEY GAME as a book, on a tablet and on a phone." sizes="(min-width: 1000px) 48vw, 92vw" />
        </figure>
        <div className="rd-final-copy">
          <Title id="final-title" lines={c.headline} />
          <p className="rd-subtitle">{c.subtitle}</p>
          <ul className="rd-final-items">
            {c.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="rd-price">
            <span className="rd-price-amount">{naira(siteConfig.registrationPrice)}</span>
            <span className="rd-price-label">One-time founding registration</span>
          </p>
          <CTA className="rd-btn-block" where="final">
            Get the complete package
          </CTA>
          <CtaNote className="rd-cta-note" />
          <p className="rd-small rd-final-join">{c.join}</p>
        </div>
      </div>
      <p className="rd-wrap rd-final-closer">{c.closer}</p>
    </section>
  );
}

export function Footer() {
  const p = siteConfig.policies;
  const links = [
    { href: p.privacy, label: 'Privacy policy' },
    { href: p.terms, label: 'Terms and conditions' },
    { href: p.refund, label: 'Refund policy' },
    { href: p.affiliateTerms, label: 'Affiliate terms' },
  ].filter((l) => l.href);
  return (
    <footer className="rd-footer">
      <div className="rd-wrap rd-footer-inner">
        <div>
          <p className="rd-footer-mark">The Money Game</p>
          <p className="rd-footer-by">
            By {siteConfig.author} · {siteConfig.slogan}
          </p>
        </div>
        <ul className="rd-footer-links">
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
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#top">
              Back to top <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
      <div className="rd-wrap rd-footer-legal">
        <p>{content.footerDisclaimer}</p>
        <p>
          &copy; {new Date().getFullYear()} The Money Game. {siteConfig.author}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* Phone-only bar: shows after the hero, hides at the package, the final offer and the footer. */
export function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('top');
    const watch = ['register', 'final'].map((id) => document.getElementById(id)).filter(Boolean) as Element[];
    const footer = document.querySelector('footer');
    if (footer) watch.push(footer);
    if (!hero || !('IntersectionObserver' in window)) return;
    let pastHero = false;
    const inside = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) pastHero = !e.isIntersecting;
        else if (e.isIntersecting) inside.add(e.target);
        else inside.delete(e.target);
      });
      const on = pastHero && inside.size === 0;
      setShow(on);
      document.documentElement.classList.toggle('has-sticky', on);
    });
    io.observe(hero);
    watch.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`rd-sticky ${show ? 'is-shown' : ''}`} aria-hidden={!show} inert={!show}>
      <p>
        <b>{naira(siteConfig.registrationPrice)}</b>
        <span>30 chapters, 30 videos, 10 eBooks</span>
      </p>
      <CTA className="rd-sticky-cta" where="sticky">
        Get access
      </CTA>
    </div>
  );
}
