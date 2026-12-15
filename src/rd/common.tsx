import { useId, useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
import manifest from '../data/imageManifest.json';
import { Picture, Rich } from '../components/ui';

/**
 * Layout choices John has still to confirm. Flip a value here and the page follows.
 * letterFirst: put Dan's letter above the product hero (his earlier ask) instead of just below it (the redesign brief).
 * heroVideo: show the product animation in the hero (his earlier ask) instead of the still product image (the redesign brief).
 */
export const layout = { letterFirst: false, heroVideo: false };

/** True once a photo is in the image manifest. Photo slots render nothing until then. */
export const hasImage = (name: string) => name in (manifest as Record<string, unknown>);

/** A photograph that appears only once the file has been supplied and processed. */
export function Photo({ name, alt, sizes, className = '', eager = false }: { name: string; alt: string; sizes?: string; className?: string; eager?: boolean }) {
  if (!hasImage(name)) return null;
  return (
    <figure className={`rd-photo ${className}`} data-reveal="image">
      <Picture name={name} alt={alt} sizes={sizes} eager={eager} />
    </figure>
  );
}

/** Section heading: lines joined into one sentence, *italic* marks the emotional close. */
export function Title({ id, lines, as: Tag = 'h2', className = '' }: { id?: string; lines: string[] | string; as?: 'h1' | 'h2' | 'h3' | 'p'; className?: string }) {
  const text = Array.isArray(lines) ? lines.join(' ') : lines;
  return (
    <Tag id={id} className={`rd-title ${className}`} data-reveal>
      <Rich text={text} />
    </Tag>
  );
}

export function Kicker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`rd-kicker ${className}`}>{children}</p>;
}

/** A row that opens to show more. Used for long supporting copy. */
export function Expand({ summary, children, className = '', defaultOpen = false, num }: { summary: ReactNode; children: ReactNode; className?: string; defaultOpen?: boolean; num?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`rd-expand ${open ? 'is-open' : ''} ${className}`}>
      <button type="button" className="rd-expand-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {num && <span className="rd-expand-num">{num}</span>}
        <span className="rd-expand-sum">{summary}</span>
        <Plus className="rd-expand-icon" size={18} strokeWidth={1.4} aria-hidden="true" />
      </button>
      <div className="rd-expand-panel" id={id} role="region">
        <div className="rd-expand-inner">{children}</div>
      </div>
    </div>
  );
}

export const pad = (n: number) => String(n).padStart(2, '0');
