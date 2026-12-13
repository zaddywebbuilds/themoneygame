/**
 * Designed visuals for places where no photograph fits.
 * Each one is drawn in code from the page's own facts and copy, so no photo is repeated on the page.
 */
import { BookOpen, Play } from 'lucide-react';
import { modules } from '../data/curriculum';
import { books } from '../data/bonuses';
import { naira, siteConfig } from '../data/siteConfig';

const pad = (n: number) => String(n).padStart(2, '0');

/* 30 chapters, each with its explainer video: a board of thirty tiles. */
export function ChapterBoard() {
  return (
    <div className="chapter-board" data-reveal aria-hidden="true">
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
          <span className="spine" key={b.slug} style={{ ['--bg' as string]: s.bg, ['--fg' as string]: s.fg, ['--i' as string]: i }}>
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
    <div className="founding-pass" aria-hidden="true">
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
