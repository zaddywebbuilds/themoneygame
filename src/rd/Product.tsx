import { useEffect, useRef, useState } from 'react';
import { BookOpen, PlayCircle } from 'lucide-react';
import { content } from '../data/content';
import { modules } from '../data/curriculum';
import { audience } from '../data/audience';
import { siteConfig, naira } from '../data/siteConfig';
import { RECOMMEND_EVENT, topics } from '../data/conversion';
import { track } from '../analytics';
import { CTA, Paras, Picture, Rich } from '../components/ui';
import { hasImage, Kicker, pad, Photo, Title } from './common';

/* The product animation at its own portrait size, with the browser's own controls.
   It plays once, silently, when it first comes into view; reduced-motion visitors start it themselves. */
function ProductFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let played = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !played) {
          played = true;
          v.muted = true;
          v.play().catch(() => {});
        } else if (!e.isIntersecting && !v.paused) v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="rd-film" data-reveal="image">
      <video
        ref={ref}
        src={siteConfig.commercialVideoUrl}
        poster={siteConfig.commercialVideoPoster}
        width={siteConfig.commercialVideoWidth}
        height={siteConfig.commercialVideoHeight}
        muted
        playsInline
        controls
        preload="none"
        aria-label="THE MONEY GAME product animation"
      />
    </figure>
  );
}

/* The product discovery moment: the lessons you missed, finally within reach. */
export function Discovery() {
  const d = content.discovery;
  const o = content.offer;
  return (
    <section className="rd-section rd-dark rd-discovery" aria-labelledby="discovery-title">
      <div className="rd-wrap rd-discovery-grid">
        <ProductFilm />
        <div className="rd-discovery-copy">
          <Kicker className="rd-kicker-light">{d.eyebrow}</Kicker>
          <Title id="discovery-title" lines={['What If the Money Lessons You Missed Growing Up', '*Were Finally Within Reach?*']} />
          <div className="rd-prose">
            <Paras items={d.body.slice(1)} />
          </div>
          <ul className="rd-nots">
            {d.nots.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p className="rd-just">{d.just}</p>
          <p className="rd-discovery-closer">
            <Rich text={d.closer.join(' ')} />
          </p>
          <div className="rd-prose rd-small-prose">
            <Paras items={o.introducing} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* The product itself: read it, watch it, understand it. */
export function Showcase() {
  const c = content.product;
  const learning = hasImage('images/learning-tablet');
  return (
    <section className="rd-section rd-champagne rd-showcase" aria-labelledby="showcase-title">
      <div className="rd-wrap">
        <div className="rd-showcase-grid">
          <figure className="rd-showcase-media" data-reveal="image">
            <Picture name="products/bundle-cutout" alt="THE MONEY GAME as a book, on a tablet and on a phone." sizes="(min-width: 1000px) 52vw, 100vw" />
          </figure>
          <div className="rd-showcase-copy">
            <Kicker>{c.eyebrow}</Kicker>
            <h2 id="showcase-title" className="rd-title" data-reveal>
              {c.title}
            </h2>
            <p className="rd-subtitle">{c.subtitle}</p>
            <p className="rd-format">{c.format}</p>
            <p className="rd-lede">{c.lead}</p>
            <ul className="rd-resources">
              {[c.ebook, c.videos].map((r, i) => (
                <li key={i} data-reveal style={{ ['--d' as string]: `${i * 100}ms` }}>
                  {i === 0 ? <BookOpen size={22} strokeWidth={1.3} aria-hidden="true" /> : <PlayCircle size={22} strokeWidth={1.3} aria-hidden="true" />}
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="rd-both">{c.both}</p>
            <p className="rd-equation">
              <span>{c.equation}</span> <b>{c.closer}</b>
            </p>
            <div className="rd-actions">
              <CTA where="showcase" />
            </div>
          </div>
        </div>
        {learning && (
          <Photo name="images/learning-tablet" alt="A woman studying THE MONEY GAME on a tablet at home." sizes="(min-width: 1000px) 40vw, 100vw" className="rd-learning-photo" />
        )}
      </div>
    </section>
  );
}

/* The 30 lessons, browsed like a well-made publication. */
export function Curriculum() {
  const c = content.curriculum;
  const [open, setOpen] = useState<Set<string>>(() => new Set([modules[0].number]));
  const [focus, setFocus] = useState<{ label: string; chapters: number[] } | null>(null);
  const [openCh, setOpenCh] = useState<number | null>(null);
  const toggle = (n: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
  const applyFocus = (label: string, chapters: number[]) => {
    setFocus({ label, chapters });
    setOpen(new Set(modules.filter((m) => m.chapters.some((ch) => chapters.includes(ch.number))).map((m) => m.number)));
  };
  useEffect(() => {
    const on = (e: Event) => applyFocus('Your recommended lessons', (e as CustomEvent<number[]>).detail);
    window.addEventListener(RECOMMEND_EVENT, on);
    return () => window.removeEventListener(RECOMMEND_EVENT, on);
  }, []);
  const allOpen = open.size === modules.length;
  return (
    <section className="rd-section rd-paper rd-curriculum" id="curriculum" aria-labelledby="curriculum-title">
      <div className="rd-wrap rd-curr-grid">
        <aside className="rd-curr-side">
          <div className="rd-curr-sticky">
            <Kicker>{c.eyebrow}</Kicker>
            <Title id="curriculum-title" lines={c.headline} className="rd-title-md" />
            <Picture name="products/book-cutout" alt="" className="rd-curr-book" sizes="200px" />
            <nav className="rd-modnav" aria-label="Curriculum modules">
              <ol>
                {modules.map((m) => (
                  <li key={m.number}>
                    <a href={`#module-${m.number}`} className={open.has(m.number) ? 'is-open' : undefined} onClick={() => setOpen((p) => new Set(p).add(m.number))}>
                      <span>{m.number}</span>
                      {m.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>
        <div className="rd-curr-main">
          <div className="rd-prose rd-curr-intro">
            <Paras items={c.intro} />
          </div>
          <div className="rd-topics">
            <p className="rd-topics-label" id="topic-label">
              What would you like to understand better?
            </p>
            <div className="rd-chips" role="group" aria-labelledby="topic-label">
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
              <p className="rd-small rd-topics-note" aria-live="polite">
                {focus.label}: {focus.chapters.length} chapters highlighted below.
              </p>
            )}
          </div>
          <div className={`rd-modules ${focus ? 'is-focused' : ''}`}>
            {modules.map((m) => {
              const isOpen = open.has(m.number);
              return (
                <div className={`rd-module ${isOpen ? 'is-open' : ''}`} key={m.number} id={`module-${m.number}`}>
                  <h3 className="rd-module-h">
                    <button type="button" aria-expanded={isOpen} aria-controls={`mod-${m.number}`} onClick={() => toggle(m.number)}>
                      <span className="rd-module-n">Module {m.number}</span>
                      <span className="rd-module-t">{m.title}</span>
                      <span className="rd-module-c">
                        Chapters {pad(m.from)}–{pad(m.to)}
                      </span>
                      <span className="rd-pm" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="rd-module-panel" id={`mod-${m.number}`}>
                    <ol className="rd-chapters-list">
                      {m.chapters.map((ch) => {
                        const match = focus?.chapters.includes(ch.number);
                        const chOpen = openCh === ch.number;
                        return (
                          <li key={ch.number} className={`${match ? 'is-match' : ''} ${chOpen ? 'is-open' : ''}`}>
                            <button type="button" aria-expanded={chOpen} onClick={() => setOpenCh(chOpen ? null : ch.number)}>
                              <span className="rd-ch-n">{pad(ch.number)}</span>
                              <span className="rd-ch-t">{ch.title}</span>
                              <span className="rd-ch-icons" aria-label="eBook chapter and explainer video">
                                <BookOpen size={14} strokeWidth={1.4} aria-hidden="true" />
                                <PlayCircle size={14} strokeWidth={1.4} aria-hidden="true" />
                              </span>
                            </button>
                            <div className="rd-ch-desc">
                              <div>
                                {ch.description.map((d, i) => (
                                  <p key={i}>{d}</p>
                                ))}
                                <p className="rd-ch-formats">eBook chapter · Explainer video</p>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="rd-curr-foot">
            <button type="button" className="rd-link" onClick={() => setOpen(allOpen ? new Set() : new Set(modules.map((m) => m.number)))}>
              {allOpen ? 'Close all modules' : 'Open all five modules'}
            </button>
            <CTA where="curriculum">Get all 30 lessons for {naira(siteConfig.registrationPrice)}</CTA>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Who it is for: a selector across all ten readers. */
const audienceGroups: { name: string; alt: string; members: number[] }[] = [
  { name: 'images/audience-investor', alt: 'A young professional reviewing an investment statement at home.', members: [0, 1, 6] },
  { name: 'images/audience-change', alt: 'A professional on a city street, looking ahead.', members: [2] },
  { name: 'images/audience-community', alt: 'Adults in a small study group, talking about money.', members: [3, 5, 7] },
  { name: 'images/audience-parent', alt: 'A parent and child at a kitchen table with a notebook.', members: [4] },
  { name: 'images/audience-business', alt: 'A business owner at work in her shop.', members: [8, 9] },
];
export function Audience() {
  const c = content.audience;
  const [active, setActive] = useState(0);
  const group = audienceGroups.find((g) => g.members.includes(active));
  const a = audience[active];
  return (
    <section className="rd-section rd-porcelain rd-audience" aria-labelledby="audience-title">
      <div className="rd-wrap">
        <div className="rd-head-split">
          <div>
            <Kicker>{c.eyebrow}</Kicker>
            <Title id="audience-title" lines={c.headline} />
          </div>
          <div className="rd-prose" data-reveal>
            <Paras items={c.intro} />
          </div>
        </div>
        <div className="rd-aud">
          <div className="rd-aud-tabs" role="tablist" aria-label="Who The Money Game is for">
            {audience.map((x, i) => (
              <button type="button" role="tab" key={i} id={`aud-tab-${i}`} aria-selected={active === i} aria-controls="aud-panel" className={active === i ? 'is-active' : undefined} onClick={() => setActive(i)}>
                <span>{pad(i + 1)}</span>
                {x.title}
              </button>
            ))}
          </div>
          <div className="rd-aud-panel" role="tabpanel" id="aud-panel" aria-labelledby={`aud-tab-${active}`} aria-live="polite">
            {group && <Photo key={group.name} name={group.name} alt={group.alt} sizes="(min-width: 1000px) 40vw, 100vw" className="rd-aud-photo" />}
            <div className="rd-aud-text" key={active}>
              <p className="rd-aud-n">{pad(active + 1)} of 10</p>
              <h3>{a.title}</h3>
              {a.description.map((d, j) => (
                <p key={j}>
                  <Rich text={d} />
                </p>
              ))}
            </div>
          </div>
        </div>
        <p className="rd-small rd-muted rd-aud-note">{c.note}</p>
        <p className="rd-lede rd-center">{c.after}</p>
        <p className="rd-statement rd-center" data-reveal>
          {c.statement}
        </p>
      </div>
    </section>
  );
}

/* What makes it different, and what it does not promise. */
export function Different() {
  const c = content.different;
  return (
    <section className="rd-section rd-ivory rd-different" aria-labelledby="different-title">
      <div className="rd-wrap">
        <div className="rd-head-split">
          <div>
            <Kicker>{c.eyebrow}</Kicker>
            <Title id="different-title" lines={c.headline} className="rd-title-md" />
          </div>
          <div className="rd-prose" data-reveal>
            <Paras items={c.intro.filter((t) => t !== 'Why?')} />
          </div>
        </div>
        <p className="rd-list-lead">{c.principlesIntro}</p>
        <ol className="rd-principles">
          {c.principles.map((p, i) => (
            <li key={i} data-reveal style={{ ['--d' as string]: `${(i % 2) * 80}ms` }}>
              <span className="rd-principle-n">{pad(i + 1)}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
        <div className="rd-promise" data-reveal>
          <h3>{c.notPromiseTitle}</h3>
          <div className="rd-prose">
            <Paras items={c.notPromise} />
          </div>
          <p className="rd-promise-closer">
            <Rich text={c.closer} />
          </p>
        </div>
      </div>
    </section>
  );
}
