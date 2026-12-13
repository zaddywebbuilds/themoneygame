import { asset } from '../data/asset';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { track } from '../analytics';
import { content } from '../data/content';
import { commissionExamples } from '../data/pricing';
import map from '../data/africaMap.json';
import { naira, siteConfig } from '../data/siteConfig';
import { CountUp, CTA, Eyebrow, Headline, Paras, Picture, PriceTag } from '../components/ui';
import { CityGrid, HundredGrid, LeaderSeal, LleSteps, TwoWindows } from '../components/Visuals';

/* 16 — The founding-participant opportunity */
export function Founding() {
  const c = content.founding;
  return (
    <section className="section dark ambient grain founding" aria-labelledby="founding-title">
      <div className="wrap">
        <div className="founding-head head-split">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="founding-title" lines={c.headline} className="h1" />
          </div>
          <div className="head-aside">
            <TwoWindows />
            <p className="lede founding-intro" data-reveal>
              {c.intro}
            </p>
          </div>
        </div>
        <div className="opps">
          {[c.one, c.two].map((o, i) => (
            <article className="opp" key={i} data-reveal style={{ ['--d' as string]: `${i * 150}ms` }}>
              <p className="caps opp-label">{o.label}</p>
              <div className="opp-top">
                <p className="opp-num" aria-hidden="true">
                  {i === 0 ? '100' : '100 × 100'}
                </p>
                {i === 0 ? <HundredGrid /> : <CityGrid />}
              </div>
              <h3 className="h3 opp-title">{o.title}</h3>
              <div className="prose">
                <Paras items={o.body} />
              </div>
              {'equation' in o && <p className="opp-equation display">{String(o.equation)}</p>}
            </article>
          ))}
        </div>
        <div className="founding-after" data-reveal>
          <p className="display founding-separate">{c.separate}</p>
          <p>{c.availability}</p>
        </div>
      </div>
    </section>
  );
}

/* 17 — The pan-African vision */
export function Network() {
  const c = content.network;
  const stats = [
    { value: 100, label: 'Proposed participating cities' },
    { value: 100, label: 'Participants per city' },
    { value: 10000, label: 'Potential city-based participants' },
    { value: 54, label: 'African nations in the wider vision' },
  ];
  const pts = map.points as number[][];
  const pairs = map.pairs as number[][];
  const arc = (a: number[], b: number[]) => {
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const k = 0.22;
    return `M${a[0]},${a[1]} Q${mx - dy * k},${my + dx * k} ${b[0]},${b[1]}`;
  };
  return (
    <section className="section dark network" aria-labelledby="network-title">
      <div className="wrap network-grid">
        <div className="network-copy">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 id="network-title" className="display h2" data-reveal>
            {c.title}
          </h2>
          <div className="prose" data-reveal>
            <Paras items={c.body} />
          </div>
          <dl className="network-stats">
            {stats.map((s, i) => (
              <div key={i} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                <dd>
                  <CountUp value={s.value} />
                </dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <figure className="network-map" data-reveal="fade">
          <div className="map-stage">
            <img src={asset('/assets/map/africa.svg')} alt="Outline map of Africa" width={map.width} height={map.height} loading="lazy" decoding="async" />
            <svg className="map-lines" viewBox={`0 ${map.y} ${map.width} ${map.height}`} aria-hidden="true" focusable="false">
              {pairs.map(([a, b], i) => (
                <path key={i} d={arc(pts[a], pts[b])} pathLength={1} style={{ '--n': i } as CSSProperties} />
              ))}
              {pts.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={2.6} style={{ '--n': i } as CSSProperties} />
              ))}
            </svg>
          </div>
          <figcaption className="small map-note">{c.note}</figcaption>
        </figure>
      </div>
      <div className="wrap network-statement">
        <Headline lines={[c.statement]} as="p" className="statement" />
        <p className="network-closer lede" data-reveal>
          {c.closer}
        </p>
      </div>
    </section>
  );
}

/* 18 — Learn. Lead. Earn. */
export function LearnLeadEarn() {
  const c = content.lle;
  return (
    <section className="section light lle" aria-labelledby="lle-title">
      <div className="wrap">
        <div className="lle-head">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="lle-title" lines={c.headline} className="h2" />
            <div className="prose lle-intro" data-reveal>
              <Paras items={c.intro} />
            </div>
          </div>
          <LleSteps />
        </div>

        <article className="lle-row lle-learn">
          <div className="lle-word" aria-hidden="true">
            Learn
          </div>
          <div className="lle-media" data-reveal="image" data-tilt="12">
            <Picture name="products/tablet-cutout" alt="THE MONEY GAME open on a tablet." sizes="(min-width: 960px) 30vw, 70vw" />
          </div>
          <div className="lle-copy" data-reveal>
            <p className="caps lle-kicker">Experience 01</p>
            <h3 className="display h2">{c.learn.title}</h3>
            <Paras items={c.learn.body} />
          </div>
        </article>

        <article className="lle-row lle-lead">
          <div className="lle-word" aria-hidden="true">
            Lead
          </div>
          <div className="lle-media lle-seal">
            <LeaderSeal />
          </div>
          <div className="lle-copy" data-reveal>
            <p className="caps lle-kicker">
              Experience 02 · {c.lead.kicker}
            </p>
            <h3 className="display h2">{c.lead.title}</h3>
            <div className="prose">
              <Paras items={c.lead.body} />
            </div>
            <p className="display lle-emphasis">{c.lead.emphasis}</p>
            <p className="small lle-note">{c.lead.note}</p>
          </div>
        </article>

        <article className="lle-row lle-earn dark">
          <div className="lle-word" aria-hidden="true">
            Earn
          </div>
          <div className="lle-copy" data-reveal>
            <p className="caps lle-kicker">
              Experience 03 · {c.earn.kicker}
            </p>
            <h3 className="display h2">{c.earn.title}</h3>
            <div className="prose">
              <Paras items={c.earn.body} />
            </div>
            <p className="lle-fifty display">
              <span className="lle-fifty-num">50%</span>
              <span>{c.earn.emphasis}</span>
            </p>
            <p className="small">{c.earn.terms}</p>
            <p>{c.earn.after}</p>
          </div>
          <div className="lle-media" data-reveal="image" data-tilt="12">
            <Picture name="products/phone-cutout" alt="THE MONEY GAME on a phone." sizes="(min-width: 960px) 22vw, 50vw" />
          </div>
        </article>
      </div>
    </section>
  );
}

/* 19 — Affiliate commission calculator */
export function Calculator() {
  const c = content.calculator;
  const fee = siteConfig.registrationPrice;
  const rate = siteConfig.affiliateCommissionRate;
  const [referrals, setReferrals] = useState(10);
  const [field, setField] = useState('10');
  const commission = referrals * fee * rate;

  // Smoothly animate the shown figure towards the new value.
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
      const p = Math.min(1, Math.max(0, (t - start) / 420));
      const v = Math.round(from + (commission - from) * (1 - Math.pow(1 - p, 3)));
      shownRef.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [commission]);

  const set = (n: number) => {
    const v = Math.max(0, Math.min(100, Math.round(Number.isFinite(n) ? n : 0)));
    setReferrals(v);
    setField(String(v));
  };

  return (
    <section className="section burgundy ambient calculator" id="calculator" aria-labelledby="calc-title">
      <div className="wrap">
        <div className="calc-head">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <Headline id="calc-title" lines={c.headline} className="h1" />
          </div>
        <dl className="calc-facts" data-reveal>
          <div>
            <dt>Registration fee</dt>
            <dd>{naira(fee)}</dd>
          </div>
          <div>
            <dt>Affiliate commission rate</dt>
            <dd>{Math.round(rate * 100)}%</dd>
          </div>
          <div>
            <dt>Commission per successful qualifying registration</dt>
            <dd>{naira(fee * rate)}</dd>
          </div>
        </dl>
        </div>
        <p className="calc-disclosure small" data-reveal>
          {c.disclosure}
        </p>
        <details className="calc-more" onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && track('affiliate_calculator_opened')}>
          <summary className="btn btn-outline calc-more-toggle">Explore the optional affiliate opportunity</summary>
        <div className="calc plate">
          <div className="calc-inputs">
            <label className="caps calc-label" htmlFor="calc-range">
              Successful registrations
            </label>
            <div className="calc-row">
              <input
                id="calc-range"
                className="calc-range"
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
                className="calc-number"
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
            <div className="calc-quick" role="group" aria-label="Quick select">
              {commissionExamples.map((n) => (
                <button type="button" key={n} className={referrals === n ? 'is-active' : undefined} aria-pressed={referrals === n} onClick={() => set(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="calc-result" aria-live="polite">
            <p className="caps">Illustrative commission</p>
            <p className="calc-amount">{naira(shown)}</p>
            <p className="small calc-sum">
              {referrals} × {naira(fee)} × {Math.round(rate * 100)}% = {naira(commission)}
            </p>
          </div>
        </div>
        <div className="calc-examples">
        <table className="table calc-table">
          <caption className="sr-only">Illustrative commission examples</caption>
          <thead>
            <tr>
              <th scope="col">Successful referrals</th>
              <th scope="col" className="num">
                Illustrative commission
              </th>
            </tr>
          </thead>
          <tbody>
            {commissionExamples.map((n) => (
              <tr key={n}>
                <td>{n}</td>
                <td className="num serif-cell">{naira(n * fee * rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="calc-bars" aria-hidden="true">
          {commissionExamples.map((n, i) => (
            <span key={n} className={`cb-bar${referrals === n ? ' is-active' : ''}`} style={{ ['--h' as string]: Math.max(4, n), ['--d' as string]: `${i * 90}ms` }}>
              <span className="cb-val">{naira(n * fee * rate)}</span>
              <span className="cb-fill" />
              <span className="cb-n">{n}</span>
            </span>
          ))}
        </div>
        </div>
        </details>
        <div className="cta-row calc-cta" data-reveal>
          <CTA />
          <PriceTag />
        </div>
      </div>
    </section>
  );
}


