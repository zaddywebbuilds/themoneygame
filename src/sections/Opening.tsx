import { Check, ChevronDown, RotateCcw } from 'lucide-react';
import { content } from '../data/content';
import { naira, siteConfig } from '../data/siteConfig';
import { CountUp, CTA, Eyebrow, Headline, Paras, Picture, PriceTag, Rich } from '../components/ui';
import { HeroVideo } from '../components/HeroVideo';
import { Book3D, ChapterBoard, SevenRing, ThirtyWall, TwoPaths } from '../components/Visuals';

/* 01 — Hero */
export function Hero() {
  const c = content.hero;
  return (
    <header className="hero dark ambient grain" id="top">
      <div className="wrap hero-brand">
        <a href="#top" className="brand-mark" aria-label="THE MONEY GAME, back to top">
          <span className="brand-name">The Money Game</span>
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-author">Dan Arubasa</span>
        </a>
        <span className="brand-slogan">{siteConfig.slogan}</span>
      </div>
      <div className="wrap hero-top">
        <div className="hero-lead" data-reveal>
          <Eyebrow className="hero-lead-eyebrow">{c.lead.eyebrow}</Eyebrow>
          <h1 className="hero-lead-text">
            <span className="hero-lead-greeting display">{c.lead.greeting}</span>{' '}
            <span className="hero-lead-body">
              <Rich text={c.lead.body} />
            </span>{' '}
            <span className="hero-lead-close display">
              <Rich text={c.lead.close} />
            </span>{' '}
            <span className="hero-lead-sub display">{c.lead.closeSub}</span>
          </h1>
        </div>
        <div className="hero-top-visual" data-reveal style={{ ['--d' as string]: '160ms' }}>
          <HeroVideo />
        </div>
        <div className="hero-top-actions" data-reveal style={{ ['--d' as string]: '280ms' }}>
          <div className="hero-actions">
            <CTA where="hero">Get the complete Money Game package</CTA>
            <PriceTag label="One-time payment" />
          </div>
          <ul className="hero-includes">
            {c.includes.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap hero-rest">
        <div className="hero-rest-head">
          <Headline as="h2" lines={c.headline} className="h-hero hero-title" />
        </div>
        <div className="hero-rest-body">
          <p className="hero-benefit" data-reveal>
            {c.benefit}
          </p>
          <p className="hero-format caps" data-reveal>
            {c.format}
          </p>
          <div className="hero-intro-inner" data-reveal>
            <Paras items={c.intro} />
          </div>
          <a className="text-link hero-explore" href="#curriculum" data-reveal>
            Explore the 30 chapters <ChevronDown size={16} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

/* 02 — The offer at a glance */
export function OfferStrip() {
  const c = content.offer;
  return (
    <section className="offer-strip light" aria-label="The offer at a glance">
      <div className="wrap">
        <dl className="stats-strip">
          {c.stats.map((s, i) => (
            <div className="stat" key={i} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <dt className="stat-label">{s.label}</dt>
              <dd className="stat-value">
                <CountUp value={s.value} format={s.money ? naira : (n) => String(n)} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="wrap offer-copy">
        <div className="offer-copy-grid">
          <div className="prose" data-reveal>
            <Paras items={c.body} />
            <p className="offer-turn serif-italic">{c.turn}</p>
          </div>
          <div className="prose" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <Paras items={c.introducing} />
          </div>
        </div>
        <div className="offer-journey">
          <div>
            <p className="offer-banner display" data-reveal>
              {c.banner}
            </p>
            <p className="offer-closer caps" data-reveal>
              {c.closer}
            </p>
            <Book3D className="offer-book" />
          </div>
          <ChapterBoard />
        </div>
      </div>
    </section>
  );
}

/* 03 — The financial education gap */
export function Gap() {
  const c = content.gap;
  return (
    <section className="section light gap" aria-labelledby="gap-title">
      <div className="wrap split split-media-left">
        <figure className="split-media frame depth-img" data-reveal="image" data-depth="0.07">
          <span className="depth-clip"><Picture name="images/payday" alt="A man at his dining table at night, looking at his phone among unpaid bills." sizes="(min-width: 960px) 44vw, 100vw" /></span>
        </figure>
        <div className="split-copy">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Headline id="gap-title" lines={c.headline} className="h2" />
          <div className="prose prose-tall gap-body" data-reveal>
            {c.body.map((t, i) => (
              <p key={i} className={t.length < 30 ? 'gap-beat serif-italic' : undefined}>
                <Rich text={t} />
              </p>
            ))}
          </div>
          <blockquote className="gap-question" data-reveal>
            <p className="display">{c.question}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

/* 04 — What we were taught */
export function Comparison() {
  const c = content.comparison;
  return (
    <section className="section beige comparison" aria-labelledby="comparison-title">
      <div className="wrap">
        <h2 id="comparison-title" className="sr-only">
          What we were taught, and what many of us were never taught
        </h2>
        <div className="compare-grid">
          <div className="compare-col" data-reveal>
            <p className="compare-label caps">What we were taught</p>
            <p className="compare-intro serif-italic">{c.taughtTitle}</p>
            <ol className="compare-list taught">
              {c.taught.map((t, i) => (
                <li key={i}>
                  <span className="compare-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="compare-col compare-col-never" data-reveal style={{ ['--d' as string]: '140ms' }}>
            <p className="compare-label caps">What many of us were never taught</p>
            <p className="compare-intro serif-italic">{c.notTaughtTitle}</p>
            <ul className="check-list compare-list">
              {c.notTaught.map((t, i) => (
                <li key={i}>
                  <Check size={16} strokeWidth={1.6} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="compare-bridge lede" data-reveal>
          {c.bridge}
        </p>
      </div>
      <div className="compare-statement dark ambient">
        <div className="wrap compare-statement-grid">
          <div>
            <Headline lines={c.statement} as="p" className="statement" />
            <div className="compare-support prose" data-reveal>
              <Paras items={c.support} />
            </div>
          </div>
          <TwoPaths />
        </div>
      </div>
    </section>
  );
}

/* 05 — The consequences: two illustrative journeys */
export function Consequences() {
  const c = content.consequences;
  return (
    <section className="section burgundy-fade consequences" aria-labelledby="consequences-title">
      <div className="wrap">
        <div className="head-split conseq-top">
          <div className="conseq-head">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="consequences-title" lines={c.headline} className="h1" />
          </div>
          <div className="conseq-story prose" data-reveal>
            <Paras items={c.story.slice(0, 4)} />
            <p className="conseq-difference display">{c.story[4]}</p>
          </div>
        </div>
        <div className="journeys" role="group" aria-label="Two illustrative journeys">
          {[c.journeyA, c.journeyB].map((j, ji) => (
            <div className={`journey journey-${ji === 0 ? 'a' : 'b'}`} key={ji} data-reveal style={{ ['--d' as string]: `${ji * 160}ms` }}>
              <p className="journey-label caps">{j.label}</p>
              <p className="journey-caption">{j.caption}</p>
              <ol className="journey-steps">
                {j.steps.map((s, i) => (
                  <li key={i} style={{ ['--s' as string]: i }}>
                    <span className="journey-node" aria-hidden="true" />
                    <span className="journey-step">{s}</span>
                  </li>
                ))}
              </ol>
              {ji === 1 && (
                <span className="journey-loop" aria-hidden="true">
                  <RotateCcw size={20} strokeWidth={1.3} />
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="journey-note small" data-reveal>
          {c.note}
        </p>
        <div className="conseq-after prose" data-reveal>
          <p className="lede">{c.after[0]}</p>
          <p>{c.after[1]}</p>
        </div>
      </div>
    </section>
  );
}

/* 06 — Seven consequences, then the legacy statement */
export function SevenConsequences() {
  const c = content.consequences;
  return (
    <>
      <section className="section wine seven" aria-labelledby="seven-title">
        <div className="wrap seven-grid">
          <div className="seven-head">
            <div className="seven-sticky">
              <Eyebrow>Seven consequences</Eyebrow>
              <h2 id="seven-title" className="display h2" data-reveal>
                {c.sevenIntro}
              </h2>
              <SevenRing />
            </div>
          </div>
          <ol className="seven-list">
            {c.seven.map((item, i) => (
              <li className="seven-item" key={i} data-reveal>
                <span className="seven-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="h3">{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section light legacy" aria-labelledby="legacy-title">
        <div className="wrap split split-media-right">
          <div className="split-copy">
            <Headline id="legacy-title" lines={c.legacyStatement} className="h2 legacy-title" />
            <div className="prose lede" data-reveal>
              <Paras items={c.legacyBody} />
            </div>
          </div>
          <figure className="split-media frame left depth-img" data-reveal="image" data-depth="0.07">
            <span className="depth-clip"><Picture name="images/family-savings" alt="A mother and her daughter counting coins into a savings jar at home." sizes="(min-width: 960px) 44vw, 100vw" /></span>
          </figure>
        </div>
      </section>
    </>
  );
}

/* 07 — The discovery */
export function Discovery() {
  const c = content.discovery;
  return (
    <section className="section light discovery" aria-labelledby="discovery-title">
      <div className="wrap discovery-inner">
        <div className="discovery-grid">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="discovery-title" lines={c.headline} className="h1" />
            <div className="discovery-body prose" data-reveal>
              <Paras items={c.body} />
            </div>
            <ul className="discovery-nots" data-reveal>
              {c.nots.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
            <p className="discovery-just lede" data-reveal>
              {c.just}
            </p>
          </div>
          <ThirtyWall />
        </div>
        <div className="discovery-closer">
          <span className="rule-gold discovery-rule" aria-hidden="true" />
          <Headline lines={c.closer} as="p" className="h1 discovery-closer-text" />
        </div>
      </div>
    </section>
  );
}
