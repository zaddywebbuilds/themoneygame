import { useEffect, useState } from 'react';
import { ArrowDown, Menu, X } from 'lucide-react';
import { content } from '../data/content';
import { naira, siteConfig } from '../data/siteConfig';
import { CTA, Picture, Rich } from '../components/ui';
import { HeroVideo } from '../components/HeroVideo';
import { layout } from './common';

/* Header: quiet over the hero, solid porcelain once the reader scrolls on. */
export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting), { rootMargin: '-72px 0px 0px 0px' });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  const links: [string, string][] = [
    ['#curriculum', 'The 30 lessons'],
    ['#money-check', 'Money check'],
    ['#bonuses', 'Bonus library'],
    ['#author', 'About Dan'],
    ['#register', 'The package'],
    ['#faq', 'Questions'],
  ];
  return (
    <header className={`rd-header ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="rd-wrap rd-header-inner">
        <a href="#top" className="rd-brand" onClick={() => setOpen(false)}>
          The Money Game
        </a>
        <nav className="rd-nav" aria-label="Page sections">
          <ul id="rd-nav-list">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <CTA className="rd-header-cta" where="nav">
          Get access
        </CTA>
        <button type="button" className="rd-menu-btn" aria-expanded={open} aria-controls="rd-nav-list" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={20} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.5} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

/* The opening: product, promise, price and the way in, on one calm dark stage. */
export function Hero() {
  const c = content.hero;
  return (
    <section className="rd-hero" id="top" aria-labelledby="hero-title">
      <div className="rd-wrap rd-hero-grid">
        <div className="rd-hero-copy">
          <p className="rd-kicker">The financial education you wish you had received earlier</p>
          <h1 id="hero-title" className="rd-hero-title">
            Perhaps, Your Parents Taught You How to Make Money. <em>But Did They Teach You How to Make Money Work for You?</em>
          </h1>
          <p className="rd-hero-benefit">{c.benefit}</p>
          <ul className="rd-hero-row" aria-label="What is included">
            <li>
              <b>30</b> Chapters
            </li>
            <li>
              <b>30</b> Explainer Videos
            </li>
            <li>
              <b>10</b> Bonus eBooks
            </li>
          </ul>
          <div className="rd-hero-buy">
            <p className="rd-price">
              <span className="rd-price-amount">{naira(siteConfig.registrationPrice)}</span>
              <span className="rd-price-label">One-time payment</span>
            </p>
            <div className="rd-hero-actions">
              <CTA where="hero">Get the complete package</CTA>
              <a className="rd-link" href="#curriculum">
                Explore the 30 Lessons <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="rd-hero-visual">
          {layout.heroVideo ? (
            <HeroVideo />
          ) : (
            <div className="rd-hero-frame">
              <Picture
                name="images/payday"
                className="rd-hero-photo"
                alt="A man at his table at night, reading his phone beside a pile of bills."
                sizes="(min-width: 1000px) 46vw, 92vw"
                eager
              />
              <Picture name="products/book-cutout" className="rd-hero-book" alt="THE MONEY GAME book by Dan Arubasa." sizes="(min-width: 1000px) 14vw, 30vw" eager />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* Dan's letter to the average income earner, set as a personal note. */
export function Letter() {
  const l = content.hero.lead;
  return (
    <section className="rd-section rd-paper rd-letter" id="letter" aria-labelledby="letter-title">
      <div className="rd-wrap rd-letter-grid">
        <figure className="rd-letter-portrait" data-reveal>
          <Picture name="author/dan-arubasa-1" alt="Dan Arubasa" sizes="180px" />
        </figure>
        <div className="rd-letter-body">
          <p className="rd-kicker" id="letter-title">
            A personal note from Dan Arubasa
          </p>
          <p className="rd-letter-for">{l.eyebrow}</p>
          <p className="rd-letter-open" data-reveal>
            {l.greeting}
          </p>
          <p className="rd-letter-text" data-reveal>
            <Rich text={l.body.replace(/\*\*/g, '')} />
          </p>
          <p className="rd-letter-text" data-reveal>
            <Rich text={l.close} />
          </p>
          <p className="rd-letter-sub" data-reveal>
            {l.closeSub}
          </p>
          <p className="rd-letter-sign">
            <span className="rd-sign-name">Dan Arubasa</span>
            <span className="rd-sign-role">Author, The Money Game</span>
          </p>
        </div>
      </div>
    </section>
  );
}
