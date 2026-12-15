import { asset } from '../data/asset';
import { createContext, Fragment, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import manifest from '../data/imageManifest.json';
import { naira, siteConfig } from '../data/siteConfig';
import { track } from '../analytics';

/* ---------- Inline marks: **bold** and *italic* ---------- */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function Paras({ items, className }: { items: string[]; className?: string }) {
  return (
    <>
      {items.map((t, i) => (
        <p key={i} className={className}>
          <Rich text={t} />
        </p>
      ))}
    </>
  );
}

type HeadingTag = 'h1' | 'h2' | 'h3' | 'p';

/** A headline set as intentional lines that reveal one after another. */
export function Headline({
  lines,
  as: Tag = 'h2',
  className = 'h1',
  id,
  delay = 0,
}: {
  lines: string[];
  as?: HeadingTag;
  className?: string;
  id?: string;
  delay?: number;
}) {
  return (
    <Tag id={id} className={`display hl ${className}`} data-reveal-hl style={{ '--d': `${delay}ms` } as CSSProperties}>
      {lines.map((line, i) => (
        <span className="hl-line" key={i}>
          <span className="hl-inner" style={{ '--i': i } as CSSProperties}>
            <Rich text={line} />
          </span>
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/* ---------- Responsive picture from the processed image manifest ---------- */
type ManifestEntry = { w: number; h: number; widths: number[] };
const images = manifest as Record<string, ManifestEntry>;

export function Picture({
  name,
  alt,
  sizes = '(min-width: 1000px) 50vw, 100vw',
  className,
  eager = false,
  style,
}: {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
}) {
  const entry = images[name];
  if (!entry) return null;
  const seen = new Set<number>();
  const candidates = entry.widths
    .map((w) => ({ file: w, real: Math.min(w, entry.w) }))
    .filter((c) => (seen.has(c.real) ? false : (seen.add(c.real), true)));
  const src = asset(`/assets/${name}-${candidates[0].file}.webp`);
  const srcSet = candidates.map((c) => `${asset(`/assets/${name}-${c.file}.webp`)} ${c.real}w`).join(', ');
  return (
    <img
      className={className}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={entry.w}
      height={entry.h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      style={style}
    />
  );
}

/* ---------- Registration ---------- */
const RegisterContext = createContext<() => void>(() => {});
export const useRegister = () => useContext(RegisterContext);

export function RegisterProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = () => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  };
  return (
    <RegisterContext.Provider value={open}>
      {children}
      {!siteConfig.paymentUrl && <RegisterDialog dialogRef={ref} />}
    </RegisterContext.Provider>
  );
}

function RegisterDialog({ dialogRef }: { dialogRef: React.RefObject<HTMLDialogElement | null> }) {
  const close = () => dialogRef.current?.close();
  return (
    <dialog
      ref={dialogRef}
      className="modal register-modal"
      aria-labelledby="register-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <button type="button" className="modal-close" onClick={close} aria-label="Close">
        <span aria-hidden="true">&times;</span>
      </button>
      <div className="modal-body plate-inset">
        <p className="eyebrow">The complete founding-participant offer</p>
        <h2 id="register-title" className="display h2">
          Registration is <em>not open yet.</em>
        </h2>
        <p className="small muted register-note">
          The registration link for THE MONEY GAME has not been published on this page yet, so no payment can be taken here.
          Please check back soon.
        </p>
        <div className="register-price">
          <span className="register-amount">{naira(siteConfig.registrationPrice)}</span>
          <span className="caps">One-time founding registration</span>
        </div>
        <ul className="dot-list register-list">
          <li>The complete 30-chapter eBook.</li>
          <li>All 30 supporting explainer videos.</li>
          <li>10 additional bonus eBooks.</li>
          <li>Eligibility for community leadership training and certification.</li>
          <li>The 50% affiliate commission opportunity.</li>
          <li>A place in the founding-participant network across Africa.</li>
        </ul>
        <button type="button" className="btn btn-outline btn-block" onClick={close}>
          Continue reading
        </button>
      </div>
    </dialog>
  );
}

export function CTA({
  children = `Get the complete package for ${naira(siteConfig.registrationPrice)}`,
  variant = 'gold',
  className = '',
  where = 'cta',
}: {
  children?: ReactNode;
  variant?: 'gold' | 'outline';
  className?: string;
  /** Short name of the place on the page, for tracking only. */
  where?: string;
}) {
  const open = useRegister();
  const onTrack = () => {
    if (where === 'hero') track('hero_cta_click');
    track(siteConfig.paymentUrl ? 'checkout_initiated' : 'register_click_pending');
  };
  const cls = `btn btn-${variant} btn-cta ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" />
    </>
  );
  if (siteConfig.paymentUrl) {
    return (
      <a className={cls} href={siteConfig.paymentUrl} rel="noopener" onClick={onTrack}>
        {inner}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={cls}
      onClick={() => {
        onTrack();
        open();
      }}
      aria-haspopup="dialog"
    >
      {inner}
    </button>
  );
}

export function PriceTag({ label = 'One-time registration' }: { label?: string }) {
  return (
    <div className="price-tag">
      <span className="amount">{naira(siteConfig.registrationPrice)}</span>
      <span className="per">{label}</span>
    </div>
  );
}

/* ---------- Count up once when seen ---------- */
export function CountUp({ value, format = (n: number) => n.toLocaleString('en-NG'), duration = 1400 }: { value: number; format?: (n: number) => string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        let start = -1;
        const tick = (t: number) => {
          if (start < 0) start = t;
          const p = Math.min(1, Math.max(0, (t - start) / duration));
          const eased = 1 - Math.pow(1 - p, 3);
          setShown(Math.round(value * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);
  return (
    <span ref={ref} aria-label={format(value)}>
      <span aria-hidden="true">{format(shown)}</span>
    </span>
  );
}

/* ---------- Scroll reveal for every [data-reveal] and headline ---------- */
export function useRevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __mgReady?: boolean }).__mgReady = true;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-hl]'));
    const showAll = new URLSearchParams(window.location.search).has('reveal');
    if (showAll || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px 6% 0px', threshold: 0.04 },
    );
    targets.forEach((t) => io.observe(t));
    root.classList.add('reveal-ready');
    return () => io.disconnect();
  }, []);
}

/* ---------- Depth: pointer tilt on [data-tilt], scroll parallax on [data-depth] ----------
   Pointer tilt runs only with a mouse or trackpad. Parallax is lighter on phones.
   Both stay off when the visitor asks for reduced motion. */
export function useDepth() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cleanups: Array<() => void> = [];

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        const max = Number(el.dataset.tilt) || 8;
        let raf = 0;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            el.style.setProperty('--ry', `${(x * max * 2).toFixed(2)}deg`);
            el.style.setProperty('--rx', `${(-y * max * 2).toFixed(2)}deg`);
            el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
            el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
          });
        };
        const enter = () => el.classList.add('is-tilting');
        const leave = () => {
          cancelAnimationFrame(raf);
          el.classList.remove('is-tilting');
          el.style.setProperty('--rx', '0deg');
          el.style.setProperty('--ry', '0deg');
        };
        el.addEventListener('pointerenter', enter);
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          el.removeEventListener('pointerenter', enter);
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        });
      });
    }

    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]'));
    if (layers.length && 'IntersectionObserver' in window) {
      const small = window.matchMedia('(max-width: 759px)').matches;
      const visible = new Set<HTMLElement>();
      let ticking = false;
      const update = () => {
        ticking = false;
        const vh = window.innerHeight;
        visible.forEach((el) => {
          const r = el.getBoundingClientRect();
          const k = (Number(el.dataset.depth) || 0.12) * (small ? 0.5 : 1);
          const off = (r.top + r.height / 2 - vh / 2) * -k;
          el.style.setProperty('--py', `${off.toFixed(1)}px`);
        });
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target as HTMLElement) : visible.delete(e.target as HTMLElement)));
        onScroll();
      });
      layers.forEach((l) => io.observe(l));
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => {
        io.disconnect();
        window.removeEventListener('scroll', onScroll);
      });
    }
    return () => cleanups.forEach((c) => c());
  }, []);
}

/** One short line under a main button, so every reader knows exactly what the ₦10,000 buys. */
export function CtaNote({ className = '' }: { className?: string }) {
  return (
    <p className={`cta-note ${className}`}>
      One payment of {naira(siteConfig.registrationPrice)}. You get 30 chapters, 30 explainer videos and 10 bonus eBooks.
    </p>
  );
}

/** Three plain steps from reading to registered. */
export function HowToJoin() {
  const steps: [string, string][] = [
    ['Tap a gold button', 'Any "Get access" or "Get the complete package" button on this page.'],
    [`Pay ${naira(siteConfig.registrationPrice)} once`, 'One registration payment. No monthly fees.'],
    ['Start learning', 'Get the 30 chapters, the 30 explainer videos and the 10 bonus eBooks.'],
  ];
  const a = siteConfig.afterPayment;
  const details = [a.delivery, a.timing, a.access, a.devices, a.support].filter(Boolean);
  return (
    <div className="how-join" data-reveal>
      <p className="caps how-join-title">How to join in 3 simple steps</p>
      <ol className="how-join-steps">
        {steps.map(([t, d], i) => (
          <li key={i}>
            <span className="how-join-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="how-join-text">
              <strong>{t}</strong>
              <span>{d}</span>
            </span>
          </li>
        ))}
      </ol>
      {details.length > 0 && (
        <div className="after-pay">
          <p className="caps how-join-title">What happens after you pay</p>
          <ul className="dot-list">
            {details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** WhatsApp enquiry link. Renders nothing until a verified number is set in siteConfig. */
export function whatsappHref() {
  const n = siteConfig.whatsappNumber.replace(/[^0-9]/g, '');
  if (!n) return '';
  return `https://wa.me/${n}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
}
export function WhatsAppFloat() {
  const href = whatsappHref();
  if (!href) return null;
  return (
    <a className="wa-float" href={href} target="_blank" rel="noopener" onClick={() => track('whatsapp_enquiry')} aria-label="Click me to speak with our team on WhatsApp">
      <MessageCircle size={22} strokeWidth={1.7} aria-hidden="true" />
      <span>Click me to speak with our team</span>
    </a>
  );
}
