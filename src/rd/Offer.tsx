import { asset } from '../data/asset';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Check } from 'lucide-react';
import { content } from '../data/content';
import { books } from '../data/bonuses';
import { commissionExamples, futurePricing, offerComparison, valueBreakdown } from '../data/pricing';
import { contributionAmounts, contributionYears } from '../data/conversion';
import map from '../data/africaMap.json';
import { naira, siteConfig } from '../data/siteConfig';
import { track } from '../analytics';
import { CountUp, CTA, HowToJoin, Paras, Picture, Rich } from '../components/ui';
import { Expand, hasImage, Kicker, Photo, Title } from './common';

/* What could consistency look like? Contributions only, no returns. */
export function Savings() {
  const [amount, setAmount] = useState(25000);
  const [field, setField] = useState('25000');
  const [years, setYears] = useState(10);
  const total = amount * 12 * years;
  const maxYears = contributionYears[contributionYears.length - 1];
  const set = (n: number) => {
    const v = Math.max(0, Math.min(10000000, Math.round(Number.isFinite(n) ? n : 0)));
    setAmount(v);
    setField(String(v));
    track('savings_illustration_used');
  };
  const photo = hasImage('images/savings-desk');
  return (
    <section className={`rd-section rd-ivory rd-savings ${photo ? 'has-photo' : ''}`} id="consistency" aria-labelledby="sv-title">
      <div className="rd-wrap rd-savings-grid">
        <div className="rd-savings-copy">
          <Photo name="images/savings-desk" alt="A tidy desk with a notebook, calculator and a cup of tea." sizes="(min-width: 1000px) 36vw, 100vw" className="rd-savings-photo" />
          <Kicker>A simple illustration</Kicker>
          <Title id="sv-title" lines={['What Could Consistency', '*Look Like Over Time?*']} />
          <p className="rd-lede">Pick an amount you could set aside each month and a number of years.</p>
          <p className="rd-small rd-muted">This illustration shows contributions alone. It excludes investment returns, fees and the effect of inflation.</p>
        </div>
        <div className="rd-savings-panel">
          <p className="rd-field-label" id="sv-amount">
            Monthly amount
          </p>
          <div className="rd-chips" role="group" aria-labelledby="sv-amount">
            {contributionAmounts.map((n) => (
              <button type="button" key={n} className={amount === n ? 'is-active' : undefined} aria-pressed={amount === n} onClick={() => set(n)}>
                {naira(n)}
              </button>
            ))}
          </div>
          <label className="rd-input">
            <span>Or type your own amount (₦)</span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={field}
              onChange={(e) => {
                setField(e.target.value);
                if (e.target.value !== '') set(Number(e.target.value));
              }}
              onBlur={() => set(Number(field))}
            />
          </label>
          <p className="rd-field-label" id="sv-years">
            Number of years
          </p>
          <div className="rd-chips" role="group" aria-labelledby="sv-years">
            {contributionYears.map((y) => (
              <button
                type="button"
                key={y}
                className={years === y ? 'is-active' : undefined}
                aria-pressed={years === y}
                onClick={() => {
                  setYears(y);
                  track('savings_illustration_used');
                }}
              >
                {y} {y === 1 ? 'year' : 'years'}
              </button>
            ))}
          </div>
          <div className="rd-sv-result" aria-live="polite">
            <dl>
              <div>
                <dt>Each month</dt>
                <dd>{naira(amount)}</dd>
              </div>
              <div>
                <dt>For</dt>
                <dd>
                  {years} {years === 1 ? 'year' : 'years'}
                </dd>
              </div>
              <div className="rd-sv-total">
                <dt>Total contributions</dt>
                <dd>{naira(total)}</dd>
              </div>
            </dl>
            <div className="rd-sv-chart" aria-hidden="true">
              {contributionYears.map((y) => (
                <span key={y} className={y === years ? 'is-active' : undefined} style={{ ['--h' as string]: `${Math.max(3, (y / maxYears) * 100)}%` }}>
                  <i />
                  <em>{y}y</em>
                </span>
              ))}
            </div>
          </div>
          <p className="rd-sv-turn">
            Now imagine understanding how consistency, time, inflation, investment risk and compound growth affect your financial future. <b>Discover these principles in Chapters 06, 10, 11 and 15 of The Money Game.</b>
          </p>
        </div>
      </div>
    </section>
  );
}

/* The complete package, staged like a product campaign. */
export function Package() {
  const c = content.complete;
  const r = content.registerNow;
  const left = books.slice(0, 5);
  const right = books.slice(5, 10);
  return (
    <section className="rd-section rd-dark rd-package" id="register" aria-labelledby="package-title">
      <div className="rd-wrap">
        <div className="rd-head-center">
          <Kicker className="rd-kicker-light">{c.eyebrow}</Kicker>
          <Title id="package-title" lines={['Everything You Need to Begin', '*Your Financial Education Journey.*']} />
        </div>
        <div className="rd-studio" aria-hidden="true" data-reveal="image">
          <div className="rd-studio-row rd-studio-left">
            {left.map((b, i) => (
              <span key={b.slug} style={{ ['--i' as string]: i }}>
                <Picture name={`books/${b.slug}-cut`} alt="" sizes="(min-width: 1000px) 9vw, 16vw" />
              </span>
            ))}
          </div>
          <div className="rd-studio-center">
            <Picture name="products/tablet-cutout" alt="" className="rd-studio-tablet" sizes="(min-width: 1000px) 16vw, 28vw" />
            <Picture name="products/book-cutout" alt="" className="rd-studio-book" sizes="(min-width: 1000px) 22vw, 40vw" />
            <Picture name="products/phone-cutout" alt="" className="rd-studio-phone" sizes="(min-width: 1000px) 9vw, 16vw" />
          </div>
          <div className="rd-studio-row rd-studio-right">
            {right.map((b, i) => (
              <span key={b.slug} style={{ ['--i' as string]: i }}>
                <Picture name={`books/${b.slug}-cut`} alt="" sizes="(min-width: 1000px) 9vw, 16vw" />
              </span>
            ))}
          </div>
        </div>
        <p className="rd-sr">THE MONEY GAME book, its tablet and phone editions, and the ten bonus eBooks.</p>
        <div className="rd-package-grid">
          <div className="rd-package-list">
            {[c.main, c.bonus, c.privileges].map((g, i) => (
              <div key={i} className="rd-package-group">
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((t) => (
                    <li key={t}>
                      <Check size={15} strokeWidth={1.6} aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                {'value' in g && <p className="rd-package-value">{String(g.value)}</p>}
              </div>
            ))}
          </div>
          <div className="rd-package-buy">
            <p className="rd-price rd-price-big">
              <span className="rd-price-amount">{naira(siteConfig.registrationPrice)}</span>
              <span className="rd-price-label">One-time founding registration</span>
            </p>
            <p className="rd-package-closer">{c.closer}</p>
            <CTA className="rd-btn-block" where="package">
              Get the complete package
            </CTA>
            <p className="rd-small rd-package-note">{r.closes}</p>
            <Expand summary="See the full value breakdown" className="rd-dark-expand">
              <table className="rd-table">
                <caption className="rd-sr">Value breakdown</caption>
                <tbody>
                  {valueBreakdown.map((v, i) => (
                    <tr key={i} className={v.strong ? 'is-strong' : undefined}>
                      <td>{v.item}</td>
                      <td>{v.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="rd-small">{c.clarification}</p>
            </Expand>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Why the founding window matters, set calmly on light paper. */
export function Window() {
  const r = content.registerNow;
  return (
    <section className="rd-section rd-porcelain rd-window" aria-labelledby="window-title">
      <div className="rd-wrap">
        <div className="rd-head-split">
          <div>
            <Kicker>{r.eyebrow}</Kicker>
            <Title id="window-title" lines={r.headline} className="rd-title-md" />
            <p className="rd-subtitle">{r.subheadline}</p>
          </div>
          <div className="rd-prose" data-reveal>
            <Paras items={r.body} />
            <ol className="rd-alloc">
              {r.allocations.map((a, i) => (
                <li key={i}>
                  <span>0{i + 1}</span>
                  {a}
                </li>
              ))}
            </ol>
            <p>
              <b>{r.closes}</b>
            </p>
          </div>
        </div>
        <div className="rd-compare-figs" data-reveal>
          <div>
            <span className="rd-fig">{naira(siteConfig.registrationPrice)}</span>
            <span>All 30 chapters and 30 videos, founding offer</span>
          </div>
          <span className="rd-or">or</span>
          <div>
            <span className="rd-fig rd-fig-muted">{naira(siteConfig.futureCompletePrice)}</span>
            <span>The same 30 chapters and videos, bought one by one later</span>
          </div>
        </div>
        <div className="rd-window-more">
          <Expand summary={r.afterTitle}>
            <div className="rd-prose">
              <Paras items={r.after} />
            </div>
            <table className="rd-table rd-table-light">
              <caption className="rd-sr">Future chapter-by-chapter pricing</caption>
              <thead>
                <tr>
                  <th scope="col">Chapters and videos</th>
                  <th scope="col">Future price</th>
                </tr>
              </thead>
              <tbody>
                {futurePricing.map((f) => (
                  <tr key={f.chapters} className={f.chapters === 30 ? 'is-strong' : undefined}>
                    <td>{f.chapters}</td>
                    <td>{f.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Expand>
          <Expand summary={r.maths}>
            <div className="rd-prose">
              <Paras items={r.mathsBody} />
              <ul className="rd-dots">
                {r.miss.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <Paras items={r.still} />
            </div>
            <table className="rd-table rd-table-light rd-table-3">
              <caption className="rd-sr">What the same ₦10,000 gets you</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Founding offer</th>
                  <th scope="col">After allocations close</th>
                </tr>
              </thead>
              <tbody>
                {offerComparison.map((o) => (
                  <tr key={o.feature}>
                    <td>{o.feature}</td>
                    <td>{o.founding}</td>
                    <td>{o.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Expand>
        </div>
        <div className="rd-window-close">
          <p className="rd-lede">{r.decision}</p>
          <p className="rd-statement">{r.closer}</p>
          <p className="rd-quiet-italic">{r.last}</p>
          <HowToJoin />
          <div className="rd-actions rd-actions-center">
            <CTA where="window" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Two founding windows and the proposed pan-African network. */
export function Network() {
  const f = content.founding;
  const n = content.network;
  const stats = [
    { value: 100, label: 'Proposed cities' },
    { value: 100, label: 'Participants per city' },
    { value: 10000, label: 'Potential participants' },
    { value: 54, label: 'African nations in the wider vision' },
  ];
  const pts = map.points as number[][];
  const pairs = map.pairs as number[][];
  const arc = (a: number[], b: number[]) => {
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    return `M${a[0]},${a[1]} Q${mx - dy * 0.22},${my + dx * 0.22} ${b[0]},${b[1]}`;
  };
  return (
    <section className="rd-section rd-ivory rd-network" aria-labelledby="network-title">
      <div className="rd-wrap">
        <div className="rd-head-center">
          <Kicker>{f.eyebrow}</Kicker>
          <Title id="network-title" lines={f.headline} className="rd-title-md" />
          <p className="rd-lede">{f.intro}</p>
        </div>
        <div className="rd-two-col rd-opps">
          {[f.one, f.two].map((o, i) => (
            <article className="rd-col" key={i} data-reveal style={{ ['--d' as string]: `${i * 120}ms` }}>
              <p className="rd-opp-label">{o.label}</p>
              <h3 className="rd-col-title">{o.title}</h3>
              <div className="rd-prose">
                <Paras items={o.body} />
              </div>
              {'equation' in o && <p className="rd-opp-eq">{String(o.equation)}</p>}
            </article>
          ))}
        </div>
        <p className="rd-center rd-opp-after">
          <b>{f.separate}</b> {f.availability}
        </p>
      </div>
      <Photo name="images/network" alt="Professionals from different African countries in conversation at a business event." sizes="100vw" className="rd-network-photo" />
      <div className="rd-wrap rd-network-grid">
        <div className="rd-network-copy">
          <Kicker>{n.eyebrow}</Kicker>
          <h3 className="rd-title rd-title-sub">{n.title}</h3>
          <div className="rd-prose">
            <Paras items={n.body} />
          </div>
          <dl className="rd-figures">
            {stats.map((s, i) => (
              <div key={i}>
                <dd>
                  <CountUp value={s.value} />
                </dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <figure className="rd-map" data-reveal="fade">
          <div className="rd-map-stage">
            <img src={asset('/assets/map/africa.svg')} alt="Outline map of Africa" width={map.width} height={map.height} loading="lazy" decoding="async" />
            <svg className="rd-map-lines" viewBox={`0 ${map.y} ${map.width} ${map.height}`} aria-hidden="true" focusable="false">
              {pairs.map(([a, b], i) => (
                <path key={i} d={arc(pts[a], pts[b])} pathLength={1} style={{ '--n': i } as CSSProperties} />
              ))}
              {pts.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={2.4} />
              ))}
            </svg>
          </div>
          <figcaption className="rd-small rd-muted">{n.note}</figcaption>
        </figure>
      </div>
      <div className="rd-wrap rd-network-close">
        <p className="rd-statement rd-center">
          <Rich text={n.statement} />
        </p>
        <p className="rd-lede rd-center">{n.closer}</p>
      </div>
    </section>
  );
}

/* Learn, lead and, quietly, earn. */
export function LeadEarn() {
  const c = content.lle;
  const k = content.calculator;
  const fee = siteConfig.registrationPrice;
  const rate = siteConfig.affiliateCommissionRate;
  const [referrals, setReferrals] = useState(10);
  const [field, setField] = useState('10');
  const commission = referrals * fee * rate;
  const [shown, setShown] = useState(commission);
  const shownRef = useRef(commission);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shownRef.current = commission;
      setShown(commission);
      return;
    }
    const from = shownRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / 380));
      const v = Math.round(from + (commission - from) * (1 - Math.pow(1 - p, 3)));
      shownRef.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [commission]);
  const set = (x: number) => {
    const v = Math.max(0, Math.min(100, Math.round(Number.isFinite(x) ? x : 0)));
    setReferrals(v);
    setField(String(v));
  };
  const workshop = hasImage('images/workshop');
  return (
    <section className="rd-section rd-porcelain rd-lle" id="calculator" aria-labelledby="lle-title">
      <div className="rd-wrap">
        <div className="rd-head-split">
          <div>
            <Kicker>{c.eyebrow}</Kicker>
            <Title id="lle-title" lines={c.headline} className="rd-title-md" />
          </div>
          <div className="rd-prose" data-reveal>
            <Paras items={c.intro} />
          </div>
        </div>
        <div className={`rd-lead ${workshop ? 'has-photo' : ''}`}>
          <Photo name="images/workshop" alt="An educator leading a discussion with a group of adults in a bright room." sizes="(min-width: 1000px) 50vw, 100vw" className="rd-lead-photo" />
          <div className="rd-lead-copy">
            <p className="rd-opp-label">{c.lead.kicker}</p>
            <h3 className="rd-col-title">{c.lead.title}</h3>
            <div className="rd-prose">
              <Paras items={c.lead.body} />
            </div>
            <p className="rd-quiet-italic">{c.lead.emphasis}</p>
            <p className="rd-small rd-muted">{c.lead.note}</p>
          </div>
        </div>
        <div className="rd-earn">
          <div className="rd-earn-copy">
            <p className="rd-opp-label">{c.earn.kicker}</p>
            <h3 className="rd-col-title">{c.earn.title}</h3>
            <div className="rd-prose">
              <Paras items={c.earn.body} />
            </div>
            <p className="rd-earn-emph">{c.earn.emphasis}</p>
            <p className="rd-small rd-muted">{c.earn.terms}</p>
            <p>{c.earn.after}</p>
          </div>
          <details className="rd-calc" onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && track('affiliate_calculator_opened')}>
            <summary>
              <span>{k.eyebrow}</span>
              <span className="rd-pm" aria-hidden="true" />
            </summary>
            <div className="rd-calc-body">
              <p className="rd-small rd-muted">{k.disclosure}</p>
              <label className="rd-field-label" htmlFor="rd-calc-range">
                Successful registrations
              </label>
              <div className="rd-calc-row">
                <input
                  id="rd-calc-range"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={referrals}
                  onChange={(e) => set(Number(e.target.value))}
                  style={{ '--p': `${referrals}%` } as CSSProperties}
                  aria-valuetext={`${referrals} successful registrations`}
                />
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={100}
                  value={field}
                  aria-label="Number of successful registrations"
                  onChange={(e) => {
                    setField(e.target.value);
                    if (e.target.value !== '') set(Number(e.target.value));
                  }}
                  onBlur={() => set(Number(field))}
                />
              </div>
              <div className="rd-chips" role="group" aria-label="Quick select">
                {commissionExamples.map((x) => (
                  <button type="button" key={x} className={referrals === x ? 'is-active' : undefined} aria-pressed={referrals === x} onClick={() => set(x)}>
                    {x}
                  </button>
                ))}
              </div>
              <p className="rd-calc-result" aria-live="polite">
                <span>Illustrative commission</span>
                <b>{naira(shown)}</b>
                <span className="rd-small">
                  {referrals} × {naira(fee)} × {Math.round(rate * 100)}% = {naira(commission)}
                </span>
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
