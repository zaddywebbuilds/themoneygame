/**
 * Designed visuals for places where no photograph fits.
 * Each one is drawn in code from the page's own facts and copy, so no photo is repeated on the page.
 */
import { BookOpen, Play, User } from 'lucide-react';
import { modules } from '../data/curriculum';
import { books } from '../data/bonuses';
import { naira, siteConfig } from '../data/siteConfig';
import africaMap from '../data/africaMap.json';

const pad = (n: number) => String(n).padStart(2, '0');

/* 30 chapters, each with its explainer video: a board of thirty tiles. */
export function ChapterBoard() {
  return (
    <div className="chapter-board tilt-glare" data-reveal data-tilt="6" aria-hidden="true">
      <div className="chapter-board-grid">
        {Array.from({ length: 30 }, (_, i) => (
          <span className="cb-tile" key={i} style={{ ['--i' as string]: i }}>
            <span className="cb-num">{pad(i + 1)}</span>
            <span className="cb-icons">
              <BookOpen size={12} strokeWidth={1.5} />
              <Play size={10} strokeWidth={1.8} />
            </span>
          </span>
        ))}
      </div>
      <div className="chapter-board-key">
        <span>
          <BookOpen size={13} strokeWidth={1.5} /> 30 chapters
        </span>
        <span>
          <Play size={11} strokeWidth={1.8} /> 30 explainer videos
        </span>
      </div>
    </div>
  );
}

/* Earning money vs understanding money: a flat, repeating line against a rising curve. */
export function TwoPaths() {
  // Earning: rises to payday, falls back, every month.
  const saw: string[] = ['M20,190'];
  for (let k = 0; k < 9; k++) {
    const x = 20 + k * 40;
    saw.push(`L${x + 30},${150 - k * 1.5} L${x + 40},${188 - k * 0.8}`);
  }
  return (
    <figure className="two-paths" data-reveal aria-hidden="true">
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="tp-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d5b36b" stopOpacity="0.32" />
            <stop offset="1" stopColor="#d5b36b" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 90, 140, 190].map((y) => (
          <line key={y} x1="20" x2="380" y1={y} y2={y} className="tp-grid" />
        ))}
        <path d="M20,196 C150,192 230,170 290,120 S360,40 380,22 L380,200 L20,200 Z" fill="url(#tp-fill)" />
        <path d="M20,196 C150,192 230,170 290,120 S360,40 380,22" className="tp-curve" pathLength={1} />
        <path d={saw.join(' ')} className="tp-saw" pathLength={1} />
        <circle cx="380" cy="22" r="4.5" className="tp-dot" />
      </svg>
      <figcaption>
        <span className="tp-key tp-key-gold">Understanding money</span>
        <span className="tp-key tp-key-pale">Earning money</span>
      </figcaption>
    </figure>
  );
}

/* Seven consequences, set as a ring of seven numbered points. */
export function SevenRing() {
  const r = 118;
  return (
    <div className="seven-ring" data-reveal aria-hidden="true">
      <svg viewBox="0 0 300 300">
        <circle cx="150" cy="150" r={r} className="sr-track" />
        <circle cx="150" cy="150" r={r - 22} className="sr-inner" />
        {Array.from({ length: 7 }, (_, i) => {
          const a = (-90 + i * (360 / 7)) * (Math.PI / 180);
          const x = 150 + r * Math.cos(a);
          const y = 150 + r * Math.sin(a);
          return (
            <g key={i} className="sr-node" style={{ ['--i' as string]: i }}>
              <circle cx={x} cy={y} r="17" />
              <text x={x} y={y + 5} textAnchor="middle">
                {pad(i + 1)}
              </text>
            </g>
          );
        })}
        <text x="150" y="172" textAnchor="middle" className="sr-seven">
          7
        </text>
      </svg>
    </div>
  );
}

/* The 30 things: a slowly moving wall of the real chapter titles. */
export function ThirtyWall() {
  const titles = modules.flatMap((m) => m.chapters.map((c) => ({ n: c.number, t: c.title })));
  const list = (hidden: boolean) => (
    <ol className="tw-list" aria-hidden={hidden || undefined}>
      {titles.map((c) => (
        <li key={c.n}>
          <span className="tw-num">{pad(c.n)}</span>
          <span className="tw-title">{c.t}</span>
        </li>
      ))}
    </ol>
  );
  return (
    <div className="thirty-wall" data-reveal>
      <p className="caps tw-label">The 30 lessons</p>
      <div className="tw-window">
        <div className="tw-track">
          {list(false)}
          {list(true)}
        </div>
      </div>
    </div>
  );
}

/* The first 100: a 10 by 10 field of places. */
export function HundredGrid() {
  return (
    <div className="dot-field" data-reveal aria-hidden="true">
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} style={{ ['--i' as string]: i }} />
      ))}
    </div>
  );
}

/* 100 cities, each with 100 places. */
export function CityGrid() {
  return (
    <div className="city-field" data-reveal aria-hidden="true">
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} style={{ ['--i' as string]: i }} />
      ))}
    </div>
  );
}

/* Community leader emblem for the Lead experience. */
export function LeaderSeal() {
  const ring = 'THE MONEY GAME · COMMUNITY LEADER · LEARN · LEAD · EARN · ';
  return (
    <div className="leader-seal" data-reveal aria-hidden="true">
      <svg viewBox="0 0 300 300">
        <defs>
          <path id="seal-ring" d="M150,150 m-112,0 a112,112 0 1,1 224,0 a112,112 0 1,1 -224,0" />
        </defs>
        <circle cx="150" cy="150" r="140" className="ls-outer" />
        <circle cx="150" cy="150" r="132" className="ls-line" />
        <circle cx="150" cy="150" r="92" className="ls-line" />
        <text className="ls-ring">
          <textPath href="#seal-ring" startOffset="0">
            {ring}
          </textPath>
        </text>
        <g className="ls-center">
          <rect x="135" y="96" width="30" height="30" transform="rotate(45 150 111)" />
          <text x="150" y="168" textAnchor="middle" className="ls-word">
            Lead
          </text>
          <text x="150" y="194" textAnchor="middle" className="ls-small">
            ANYWHERE IN AFRICA
          </text>
        </g>
      </svg>
    </div>
  );
}

/* The ten bonus eBooks as a row of spines, beside the main book. */
const spines: Record<string, { label: string; bg: string; fg: string }> = {
  ginger: { label: 'Ginger', bg: '#b5561e', fg: '#fff7ec' },
  beans: { label: 'Beans', bg: '#6c2f1b', fg: '#f6e7d6' },
  potato: { label: 'Potato', bg: '#e6b83c', fg: '#3a2008' },
  snail: { label: 'Snail Farming', bg: '#2f8a3b', fg: '#f3ffe9' },
  banana: { label: 'Banana', bg: '#e9cf3f', fg: '#2c2408' },
  'hedge-funding': { label: 'Hedge Funding', bg: '#f3efe6', fg: '#1a1a1a' },
  'strategic-thinking': { label: 'Strategic Thinking', bg: '#2b2b2d', fg: '#e8c24a' },
  'one-big-why': { label: 'One Big Why', bg: '#8d1c1f', fg: '#fff3ea' },
  'time-compression': { label: 'Time Compression', bg: '#3a3127', fg: '#f2d36b' },
  'social-capital': { label: 'Social Capital', bg: '#161616', fg: '#e9c64e' },
};

export function BonusSpines() {
  return (
    <div className="spines" aria-hidden="true">
      {books.map((b, i) => {
        const s = spines[b.slug];
        return (
          <span className="spine" key={b.slug} style={{ ['--bg' as string]: s.bg, ['--fg' as string]: s.fg, ['--i' as string]: i, height: `${78 + ((i * 7) % 5) * 5.5}%` }}>
            <span className="spine-num">{b.number}</span>
            <span className="spine-label">{s.label}</span>
            <span className="spine-author">Dan Arubasa</span>
          </span>
        );
      })}
    </div>
  );
}

export function VideoReel() {
  return (
    <div className="video-reel" aria-hidden="true">
      {Array.from({ length: 30 }, (_, i) => (
        <span key={i}>
          <Play size={9} strokeWidth={2} />
          {pad(i + 1)}
        </span>
      ))}
    </div>
  );
}

/* The founding pass: what one registration holds, as a ticket. */
export function FoundingPass() {
  return (
    <div className="founding-pass tilt-glare" data-tilt="9" aria-hidden="true">
      <div className="fp-inner">
        <div className="fp-top">
          <span className="fp-brand">The Money Game</span>
          <span className="caps fp-kind">Founding participant</span>
        </div>
        <p className="fp-title">Learn the Game Before You Play It.</p>
        <ul className="fp-rows">
          <li>
            <span>30</span> Financial education chapters
          </li>
          <li>
            <span>30</span> Supporting explainer videos
          </li>
          <li>
            <span>10</span> Additional bonus eBooks
          </li>
        </ul>
        <div className="fp-stub">
          <span className="fp-price">{naira(siteConfig.registrationPrice)}</span>
          <span className="caps">One-time registration</span>
        </div>
        <span className="fp-notch fp-notch-l" />
        <span className="fp-notch fp-notch-r" />
      </div>
    </div>
  );
}

/* 30 chapters plus 30 videos: sixty squares, filled in two colours. */
export function SixtyField() {
  return (
    <div className="sixty" aria-hidden="true">
      <div className="sixty-field">
        {Array.from({ length: 60 }, (_, i) => (
          <span key={i} className={i < 30 ? 'sx-book' : 'sx-video'} style={{ ['--i' as string]: i }}>
            {i < 30 ? <BookOpen size={12} strokeWidth={1.5} /> : <Play size={10} strokeWidth={1.8} />}
          </span>
        ))}
      </div>
      <p className="sixty-sum">
        <span>30</span>+<span>30</span>=<strong>60</strong>
      </p>
    </div>
  );
}

/* The curriculum as a wheel: one arc per module, sized by its number of lessons. */
export function ModuleWheel() {
  const total = modules.reduce((n, m) => n + m.chapters.length, 0);
  const r = 104;
  const c = 2 * Math.PI * r;
  const gap = 6;
  let offset = 0;
  return (
    <div className="module-wheel" data-reveal aria-hidden="true">
      <svg viewBox="0 0 260 260">
        <circle cx="130" cy="130" r={r} className="mw-track" />
        {modules.map((m, i) => {
          const len = (m.chapters.length / total) * c;
          const seg = (
            <circle
              key={m.number}
              cx="130"
              cy="130"
              r={r}
              className={`mw-seg mw-seg-${i % 5}`}
              strokeDasharray={`${len - gap} ${c - len + gap}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 130 130)"
              style={{ ['--i' as string]: i }}
            />
          );
          offset += len;
          return seg;
        })}
        <text x="130" y="138" textAnchor="middle" className="mw-num">
          {total}
        </text>
        <text x="130" y="162" textAnchor="middle" className="mw-label">
          LESSONS
        </text>
      </svg>
      <ul className="mw-key">
        {modules.map((m, i) => (
          <li key={m.number}>
            <span className={`mw-dot mw-seg-${i % 5}`} />
            <span className="mw-key-num">{m.number}</span>
            <span>{m.chapters.length} lessons</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Ten kinds of reader: ten numbered places. */
export function TenReaders() {
  return (
    <div className="ten-readers" data-reveal aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} style={{ ['--i' as string]: i }}>
          <User size={18} strokeWidth={1.3} />
          <em>{pad(i + 1)}</em>
        </span>
      ))}
    </div>
  );
}

/* Fills the eighth place beside principle seven: the brand mark and its slogan. */
export function BrandPlate() {
  return (
    <li className="brand-plate" aria-hidden="true" data-reveal>
      <span className="bp-diamond" />
      <span className="bp-name">The Money Game</span>
      <span className="bp-rule" />
      <span className="caps bp-slogan">{siteConfig.slogan}</span>
      <span className="caps bp-author">Dan Arubasa</span>
    </li>
  );
}

/* A collection's five bonus numbers, set large beside its heading. */
export function CollectionNumbers({ from }: { from: number }) {
  return (
    <div className="coll-nums" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="coll-num" data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
          {pad(from + i)}
        </span>
      ))}
    </div>
  );
}

/* Closes a five-book gallery where the grid has a sixth cell: the five titles as spines. */
export function GalleryPlate({ titles, label }: { titles: string[]; label: string }) {
  return (
    <li className="gallery-plate" aria-hidden="true" data-reveal>
      <span className="gp-stack">
        {titles.map((t, i) => (
          <span key={t} className={`gp-spine gp-spine-${i}`}>
            <span>{t}</span>
          </span>
        ))}
      </span>
      <span className="gp-label caps">{label}</span>
    </li>
  );
}

/* Ten eBooks at their stated value each, summed into the combined figure beside it. */
export function TenTally() {
  return (
    <div className="ten-tally" aria-hidden="true">
      <div className="tt-grid">
        {books.map((b, i) => (
          <span key={b.slug} className={`tt-book ${i < 5 ? 'tt-agri' : 'tt-wealth'}`} data-reveal style={{ ['--d' as string]: `${i * 60}ms` }}>
            <span className="tt-n">{pad(i + 1)}</span>
            <span className="tt-v">{naira(b.value)}</span>
          </span>
        ))}
      </div>
      <span className="tt-sum caps">10 × {naira(5000)}</span>
    </div>
  );
}

/* "Two distinct participation windows": two lit 3D portals on one gold plinth (one fee). */
export function TwoWindows() {
  const pts = (africaMap.points as number[][]);
  const portals = [
    {
      kicker: 'Opportunity 01',
      big: 'First 100',
      sub: 'Across Africa, from any country',
      art: (
        <svg className="wn-art" viewBox={`0 ${africaMap.y} ${africaMap.width} ${africaMap.height}`} focusable="false">
          {(africaMap.pairs as number[][]).map(([a, b], k) => (
            <line key={k} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} />
          ))}
          {pts.map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={k % 5 === 0 ? 9 : 6} />
          ))}
        </svg>
      ),
    },
    {
      kicker: 'Opportunity 02',
      big: '100 × 100',
      sub: 'First 100 in each of 100 cities',
      art: (
        <svg className="wn-art wn-city" viewBox="0 0 200 120" focusable="false">
          {[
            [6, 62, 22], [30, 38, 20], [52, 70, 18], [72, 22, 24], [98, 50, 18], [118, 8, 22], [142, 44, 20], [164, 66, 16], [182, 30, 14],
          ].map(([x, y, w], k) => (
            <g key={k}>
              <rect className="wn-bldg" x={x} y={y} width={w} height={120 - y} />
              {Array.from({ length: Math.floor((112 - y) / 12) }).map((_, r) =>
                [0, 1].map((c) => (
                  <rect key={`${r}-${c}`} className={(r + c + k) % 3 === 0 ? 'wn-win off' : 'wn-win'} x={x + 4 + c * (w / 2 - 2)} y={y + 6 + r * 12} width={w / 2 - 6} height={5} />
                )),
              )}
            </g>
          ))}
        </svg>
      ),
    },
  ];
  return (
    <div className="two-windows" aria-hidden="true">
      <div className="wn-stage">
        {portals.map((p, i) => (
          <span key={p.kicker} className={`wn-arch wn-arch-${i}`} data-reveal style={{ ['--d' as string]: `${i * 160}ms` }}>
            <span className="wn-light" />
            <span className="wn-kicker caps">{p.kicker}</span>
            {p.art}
            <span className="wn-big">{p.big}</span>
            <span className="wn-sub">{p.sub}</span>
          </span>
        ))}
        <span className="wn-and">&amp;</span>
      </div>
      <div className="wn-plinth" data-reveal style={{ ['--d' as string]: '320ms' }}>
        <span className="caps">Two separate opportunities</span>
        <strong>One registration fee: {naira(siteConfig.registrationPrice)}</strong>
      </div>
    </div>
  );
}

/* Learn, Lead, Earn: three rising steps, one for each experience below. */
export function LleSteps() {
  const steps = ['Learn', 'Lead', 'Earn'];
  return (
    <div className="lle-steps" aria-hidden="true">
      {steps.map((w, i) => (
        <span key={w} className={`lx-step lx-step-${i}`} data-reveal style={{ ['--d' as string]: `${i * 140}ms` }}>
          <span className="lx-num caps">Experience {pad(i + 1)}</span>
          <span className="lx-word">{w}</span>
        </span>
      ))}
    </div>
  );
}

/* "The price of two chapters could give you access to all thirty": 2 tiles against 30, same price. */
export function TwoVsThirty() {
  const rows = [
    { label: 'Chapter by chapter, later', n: 2, price: naira(10000), cls: 'tv-later' },
    { label: 'Founding registration, now', n: 30, price: naira(siteConfig.registrationPrice), cls: 'tv-now' },
  ];
  return (
    <div className="two-vs-thirty" aria-hidden="true">
      {rows.map((r, k) => (
        <div key={r.cls} className={`tv-row ${r.cls}`} data-reveal style={{ ['--d' as string]: `${k * 180}ms` }}>
          <span className="tv-label caps">{r.label}</span>
          <span className="tv-tiles">
            {Array.from({ length: 30 }, (_, i) => (
              <span key={i} className={i < r.n ? 'on' : undefined}>
                {i < r.n ? pad(i + 1) : ''}
              </span>
            ))}
          </span>
          <span className="tv-foot">
            <span className="tv-count">
              {r.n} {r.n === 30 ? 'chapters + 30 videos' : 'chapters'}
            </span>
            <span className="tv-price">{r.price}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/* THE MONEY GAME as a real 3D book: a designed cover, spine, page block and back, drawn in CSS. */
export function Book3D({ className = '' }: { className?: string }) {
  return (
    <div className={`book3d ${className}`} aria-hidden="true">
      <div className="b3" data-tilt="14">
        <div className="b3-face b3-front">
          <span className="b3-eyebrow">30 Chapters · 30 Explainer Videos</span>
          <span className="b3-title">
            The
            <br />
            Money
            <br />
            Game
          </span>
          <span className="b3-rule" />
          <span className="b3-author">Dan Arubasa</span>
        </div>
        <div className="b3-face b3-back" />
        <div className="b3-face b3-spine">
          <span>The Money Game</span>
        </div>
        <div className="b3-face b3-pages" />
        <div className="b3-face b3-top" />
        <div className="b3-face b3-bottom" />
      </div>
      <span className="b3-shadow" />
    </div>
  );
}
