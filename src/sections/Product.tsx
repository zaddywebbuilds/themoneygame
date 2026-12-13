import { useEffect, useState } from 'react';
import { BookOpen, ChevronsDownUp, ChevronsUpDown, KeyRound, Landmark, MonitorPlay, PlayCircle, Sprout, TrendingUp, Users } from 'lucide-react';

const principleIcons = [Landmark, KeyRound, MonitorPlay, Users, Sprout, TrendingUp, BookOpen];
import { content } from '../data/content';
import { modules } from '../data/curriculum';
import { audience } from '../data/audience';
import { siteConfig } from '../data/siteConfig';
import { RECOMMEND_EVENT, topics } from '../data/conversion';
import { track } from '../analytics';
import { CTA, Eyebrow, Headline, Paras, Picture, PriceTag, Rich } from '../components/ui';
import { BrandPlate, ModuleWheel, SixtyField, TenReaders } from '../components/Visuals';

/* 08 — The architecture of wealth (cinematic reveal) */
export function Reveal() {
  const c = content.reveal;
  return (
    <section className="section dark ambient reveal" aria-labelledby="reveal-title">
      <div className="wrap">
        <Eyebrow className="reveal-eyebrow">{c.eyebrow}</Eyebrow>
        <h2 id="reveal-title" className="sr-only">
          The architecture of wealth
        </h2>
        <div className="reveal-grid">
          <div className="reveal-media tilt-glare" data-reveal="image" data-tilt="6">
            {siteConfig.revealVideoUrl ? (
              <video
                className="reveal-video"
                src={siteConfig.revealVideoUrl}
                poster={siteConfig.commercialVideoPoster}
                muted
                playsInline
                controls
                preload="none"
              />
            ) : (
              <Picture
                name="images/hero-composition"
                alt="THE MONEY GAME book with its tablet and phone editions on a dark reflective surface."
                sizes="(min-width: 960px) 46vw, 100vw"
              />
            )}
          </div>
          <div className="reveal-lines">
            {c.lines.map((line, i) => (
              <p key={i} className={`reveal-line display ${i === 2 ? 'reveal-line-last' : ''}`} data-reveal style={{ ['--d' as string]: `${i * 220}ms` }}>
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 09 — Read it. Watch it. Understand it. */
export function ReadWatch() {
  const c = content.product;
  return (
    <section className="section beige readwatch" aria-labelledby="readwatch-title">
      <div className="wrap">
        <div className="readwatch-head">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 id="readwatch-title" className="display h1" data-reveal>
            {c.title}
          </h2>
          <p className="readwatch-sub serif-italic" data-reveal>
            {c.subtitle}
          </p>
          <p className="caps readwatch-format" data-reveal>
            {c.format}
          </p>
        </div>
        <div className="readwatch-grid">
          <figure className="readwatch-media" data-reveal="image" data-tilt="8">
            <Picture name="products/bundle" alt="THE MONEY GAME as a printed book, on a tablet and on a phone." sizes="(min-width: 960px) 52vw, 100vw" />
          </figure>
          <div className="readwatch-copy">
            <p className="lede" data-reveal>
              {c.lead}
            </p>
            {[c.ebook, c.videos].map((r, i) => (
              <div className="resource" key={i} data-reveal style={{ ['--d' as string]: `${i * 120}ms` }}>
                <span className="resource-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="h3 resource-title">
                    {i === 0 ? <BookOpen size={20} strokeWidth={1.4} aria-hidden="true" /> : <PlayCircle size={20} strokeWidth={1.4} aria-hidden="true" />}
                    {r.title}
                  </h3>
                  <p>{r.body}</p>
                </div>
              </div>
            ))}
            <p className="readwatch-both serif-italic" data-reveal>
              {c.both}
            </p>
          </div>
        </div>
        <div className="readwatch-closer" data-reveal>
          <div>
            <p className="caps">{c.equation}</p>
            <p className="display readwatch-sixty">{c.closer}</p>
            <div className="cta-row readwatch-cta">
              <CTA />
              <PriceTag />
            </div>
          </div>
          <SixtyField />
        </div>
      </div>
    </section>
  );
}

/* 10 — Interactive curriculum explorer */
export function Curriculum() {
  const c = content.curriculum;
  const [open, setOpen] = useState<Set<string>>(() => new Set([modules[0].number]));
  const toggle = (n: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
  const allOpen = open.size === modules.length;
  const [focus, setFocus] = useState<{ label: string; chapters: number[] } | null>(null);
  const applyFocus = (label: string, chapters: number[]) => {
    setFocus({ label, chapters });
    setOpen(new Set(modules.filter((m) => m.chapters.some((ch) => chapters.includes(ch.number))).map((m) => m.number)));
  };
  useEffect(() => {
    const on = (e: Event) => applyFocus('Your recommended lessons', (e as CustomEvent<number[]>).detail);
    window.addEventListener(RECOMMEND_EVENT, on);
    return () => window.removeEventListener(RECOMMEND_EVENT, on);
  }, []);

  return (
    <section className="section charcoal curriculum" id="curriculum" aria-labelledby="curriculum-title">
      <div className="wrap">
        <div className="curriculum-head head-split">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="curriculum-title" lines={c.headline} className="h1" />
          </div>
          <div className="head-aside">
            <ModuleWheel />
            <div className="prose curriculum-intro" data-reveal>
              <Paras items={c.intro} />
            </div>
          </div>
        </div>
        <div className="topic-filter" data-reveal>
          <p className="caps topic-filter-label" id="topic-filter-label">What would you like to understand better?</p>
          <div className="topic-chips" role="group" aria-labelledby="topic-filter-label">
            {topics.map((t) => (
              <button
                type="button"
                key={t.label}
                className={focus?.label === t.label ? 'is-active' : undefined}
                aria-pressed={focus?.label === t.label}
                onClick={() => {
                  applyFocus(t.label, t.chapters);
                  track('curriculum_filter');
                }}
              >
                {t.label}
              </button>
            ))}
            <button
              type="button"
              className={!focus ? 'is-active' : undefined}
              aria-pressed={!focus}
              onClick={() => {
                setFocus(null);
                setOpen(new Set([modules[0].number]));
              }}
            >
              View all
            </button>
          </div>
          {focus && (
            <p className="small topic-filter-note" aria-live="polite">
              {focus.label}: {focus.chapters.length} chapters highlighted below.
            </p>
          )}
        </div>
        <div className={`curriculum-grid${focus ? ' is-focused' : ''}`}>
          <nav className="module-nav" aria-label="Curriculum modules">
            <div className="module-nav-inner">
              <ol>
                {modules.map((m) => (
                  <li key={m.number}>
                    <a
                      href={`#module-${m.number}`}
                      onClick={() => setOpen((prev) => new Set(prev).add(m.number))}
                      className={open.has(m.number) ? 'is-open' : undefined}
                    >
                      <span className="module-nav-num">{m.number}</span>
                      <span className="module-nav-title">{m.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <button
                type="button"
                className="text-link module-toggle-all"
                onClick={() => setOpen(allOpen ? new Set() : new Set(modules.map((m) => m.number)))}
              >
                {allOpen ? <ChevronsDownUp size={16} strokeWidth={1.6} aria-hidden="true" /> : <ChevronsUpDown size={16} strokeWidth={1.6} aria-hidden="true" />}
                {allOpen ? 'Collapse all' : 'Expand all'}
              </button>
            </div>
          </nav>
          <div className="modules">
            {modules.map((m) => {
              const isOpen = open.has(m.number);
              const count = m.to - m.from + 1;
              const range = `${String(m.from).padStart(2, '0')}–${String(m.to).padStart(2, '0')}`;
              return (
                <div className={`module ${isOpen ? 'is-open' : ''}`} key={m.number} id={`module-${m.number}`}>
                  <h3 className="module-heading">
                    <button
                      type="button"
                      className="acc-trigger module-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`module-panel-${m.number}`}
                      onClick={() => toggle(m.number)}
                    >
                      <span className="module-num">{m.number}</span>
                      <span className="module-meta">
                        <span className="module-title">{m.title}</span>
                        <span className="module-count caps">
                          {count} lessons · Chapters {range}
                        </span>
                      </span>
                      <span className="acc-icon" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className={`acc-panel ${isOpen ? 'open' : ''}`} id={`module-panel-${m.number}`}>
                    <div>
                      <ol className="chapters">
                        {m.chapters.map((ch) => (
                          <li className={`chapter${focus?.chapters.includes(ch.number) ? ' is-match' : ''}`} key={ch.number}>
                            <span className="chapter-num">{String(ch.number).padStart(2, '0')}</span>
                            <div className="chapter-body">
                              <h4 className="chapter-title">{ch.title}</h4>
                              {ch.description.map((d, i) => (
                                <p key={i}>{d}</p>
                              ))}
                              <p className="chapter-formats">
                                <span>
                                  <BookOpen size={14} strokeWidth={1.5} aria-hidden="true" /> eBook chapter
                                </span>
                                <span>
                                  <PlayCircle size={14} strokeWidth={1.5} aria-hidden="true" /> Explainer video
                                </span>
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="cta-row curriculum-cta" data-reveal>
          <CTA where="curriculum">Get all 30 lessons</CTA>
          <PriceTag />
        </div>
      </div>
    </section>
  );
}

/* 11 — Who is The Money Game for? */
export function Audience() {
  const c = content.audience;
  const [active, setActive] = useState<number | null>(0);
  return (
    <section className="section light audience" aria-labelledby="audience-title">
      <div className="wrap">
        <div className="audience-head head-split">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="audience-title" lines={c.headline} className="h1" />
          </div>
          <div className="head-aside">
            <TenReaders />
            <div className="prose audience-intro" data-reveal>
              <Paras items={c.intro} />
            </div>
          </div>
        </div>
        <div className="audience-selector" data-reveal>
          {audience.map((a, i) => {
            const isActive = active === i;
            return (
              <div className={`aud-item ${isActive ? 'is-active' : ''}`} key={i}>
                <button
                  type="button"
                  className="aud-trigger"
                  aria-expanded={isActive}
                  aria-controls={`aud-panel-${i}`}
                  onClick={() => setActive((prev) => (prev === i && window.matchMedia('(max-width: 959px)').matches ? null : i))}
                  style={{ gridRow: i + 1 }}
                >
                  <span className="aud-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="aud-title">{a.title}</span>
                  <span className="acc-icon" aria-hidden="true" />
                </button>
                <div className={`aud-panel acc-panel ${isActive ? 'open' : ''}`} id={`aud-panel-${i}`} role="region" aria-label={a.title}>
                  <div>
                    <div className="aud-panel-inner">
                      <span className="aud-panel-num" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="h2 display aud-panel-title">{a.title}</h3>
                      {a.description.map((d, j) => (
                        <p key={j}>
                          <Rich text={d} />
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="small audience-note" data-reveal>
          {c.note}
        </p>
        <div className="audience-after" data-reveal>
          <p className="lede">{c.after}</p>
          <p className="display audience-statement">{c.statement}</p>
        </div>
      </div>
    </section>
  );
}

/* 12 — What makes The Money Game different? */
export function Different() {
  const c = content.different;
  return (
    <section className="section burgundy ambient different" aria-labelledby="different-title">
      <div className="wrap">
        <div className="head-split different-top">
          <div className="different-head">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="different-title" lines={c.headline} className="h2 different-title" />
          </div>
          <div className="different-intro prose" data-reveal>
            {c.intro.map((t, i) => (
              <p key={i} className={t === 'Why?' ? 'different-why display' : undefined}>
                {t}
              </p>
            ))}
          </div>
        </div>
        <p className="caps different-lead" data-reveal>
          {c.principlesIntro}
        </p>
        <ol className="principles">
          {c.principles.map((p, i) => (
            <li className="principle" key={i} data-reveal style={{ ['--d' as string]: `${(i % 2) * 100}ms` }}>
              <span className="principle-top">
                <span className="principle-num">{String(i + 1).padStart(2, '0')}</span>
                {(() => {
                  const Icon = principleIcons[i % principleIcons.length];
                  return (
                    <span className="principle-icon" aria-hidden="true">
                      <Icon size={26} strokeWidth={1.2} />
                    </span>
                  );
                })()}
              </span>
              <h3 className="h3">{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
          {c.principles.length % 2 === 1 && <BrandPlate />}
        </ol>
        <div className="not-promise plate" data-reveal>
          <h3 className="display h2">{c.notPromiseTitle}</h3>
          <div className="prose">
            <Paras items={c.notPromise} />
          </div>
        </div>
        <div className="different-closer">
          <Headline lines={[c.closer]} as="p" className="statement" />
          <div className="cta-row" data-reveal>
            <CTA />
            <PriceTag />
          </div>
        </div>
      </div>
    </section>
  );
}
