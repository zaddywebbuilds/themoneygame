import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { content } from '../data/content';
import { agricultureBooks, books, wealthBooks, type Book } from '../data/bonuses';
import { naira } from '../data/siteConfig';
import { CTA, Eyebrow, Headline, Paras, Picture } from '../components/ui';

/* 13 — The bonus library */
export function BonusLibrary() {
  const c = content.bonuses;
  const rows = [books.slice(0, 5), books.slice(5, 10)];
  return (
    <section className="section dark ambient library" aria-labelledby="library-title">
      <div className="wrap">
        <div className="library-head">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Headline id="library-title" lines={c.headline} className="h-hero library-title" />
          <p className="library-sub display" data-reveal>
            {c.subheadline}
          </p>
          <div className="prose library-intro" data-reveal>
            <Paras items={c.intro} />
          </div>
        </div>
        <div className="shelf" aria-hidden="true">
          {rows.map((row, r) => (
            <div className={`shelf-row shelf-row-${r + 1}`} key={r}>
              {row.map((b, i) => (
                <div className="shelf-book" key={b.slug} data-reveal style={{ ['--d' as string]: `${r * 220 + i * 70}ms`, ['--k' as string]: i - 2 }}>
                  <Picture name={`books/${b.slug}-book`} alt="" sizes="(min-width: 960px) 18vw, 34vw" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <dl className="library-facts" data-reveal>
          <div>
            <dt>Agricultural business eBooks</dt>
            <dd>5</dd>
          </div>
          <div>
            <dt>Strategic wealth creation eBooks</dt>
            <dd>5</dd>
          </div>
          <div>
            <dt>Stated value per eBook</dt>
            <dd>{naira(5000)}</dd>
          </div>
          <div>
            <dt>Combined stated bonus value</dt>
            <dd>{naira(50000)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function BookDialog({ book, onClose, dialogRef }: { book: Book | null; onClose: () => void; dialogRef: React.RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog
      ref={dialogRef}
      className="modal light-modal book-modal"
      aria-labelledby="book-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
    >
      <button type="button" className="modal-close" onClick={() => dialogRef.current?.close()} aria-label="Close">
        <X size={18} strokeWidth={1.6} aria-hidden="true" />
      </button>
      {book && (
        <div className="modal-body book-modal-body">
          <div className="book-modal-media">
            <Picture name={`books/${book.slug}-devices`} alt={`${book.title} as an eBook on a tablet, a phone and in print.`} sizes="(min-width: 900px) 460px, 90vw" />
          </div>
          <div className="book-modal-copy">
            <p className="eyebrow">Bonus eBook {book.number}</p>
            <h3 id="book-modal-title" className="display h2">
              {book.title}
            </h3>
            {book.tagline && <p className="serif-italic book-tagline">{book.tagline}</p>}
            <p>{book.description}</p>
            <p className="book-value">
              <span className="caps">Stated value</span>
              <span className="book-value-amount">{naira(book.value)}</span>
              <span className="caps book-included">Included as a founding bonus</span>
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}

function BookGallery({ list, variant }: { list: Book[]; variant: 'agriculture' | 'wealth' }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Book | null>(null);
  const openBook = (b: Book) => {
    setCurrent(b);
    requestAnimationFrame(() => ref.current?.showModal());
  };
  return (
    <>
      <ul className={`gallery gallery-${variant}`}>
        {list.map((b, i) => (
          <li className="gallery-item" key={b.slug} data-reveal style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
            <button type="button" className="gallery-btn" onClick={() => openBook(b)} aria-haspopup="dialog">
              <span className="gallery-cover">
                <Picture name={`books/${b.slug}-book`} alt={`Cover of ${b.title}`} sizes="(min-width: 1100px) 22vw, (min-width: 700px) 30vw, 46vw" />
              </span>
              <span className="gallery-num caps">Bonus {b.number}</span>
              <span className="gallery-title">{b.title}</span>
            </button>
            <p className="gallery-desc">{b.description}</p>
            <p className="gallery-value">
              <span>{naira(b.value)}</span> stated value · Included as a founding bonus
            </p>
            <button type="button" className="text-link gallery-more" onClick={() => openBook(b)} aria-haspopup="dialog">
              View the eBook editions
            </button>
          </li>
        ))}
      </ul>
      <BookDialog book={current} onClose={() => setCurrent(null)} dialogRef={ref} />
    </>
  );
}

/* 14 — Agricultural business collection */
export function AgricultureBooks() {
  const c = content.bonuses;
  return (
    <section className="section light books books-agri" aria-labelledby="agri-title">
      <div className="wrap">
        <Eyebrow>Bonus collection 01–05</Eyebrow>
        <Headline id="agri-title" lines={c.agricultureTitle} className="h1" />
        <BookGallery list={agricultureBooks} variant="agriculture" />
      </div>
    </section>
  );
}

/* 15 — Strategic wealth creation collection, then the ₦50,000 value */
export function WealthBooks() {
  const c = content.bonuses;
  return (
    <section className="section beige books books-wealth" aria-labelledby="wealth-title">
      <div className="wrap">
        <div className="books-wealth-head">
          <Eyebrow>Bonus collection 06–10</Eyebrow>
          <Headline id="wealth-title" lines={c.wealthTitle} className="h1" />
        </div>
        <BookGallery list={wealthBooks} variant="wealth" />
        <div className="bonus-worth">
          <div className="bonus-worth-figure" data-reveal>
            <span className="bonus-worth-amount">{naira(50000)}</span>
            <span className="caps">Combined stated value of all ten bonus eBooks</span>
            <span className="display bonus-worth-included">Included with your founding registration.</span>
          </div>
          <div className="bonus-worth-copy prose" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <h3 className="display h3">{c.worthTitle}</h3>
            <Paras items={c.worth} />
            <p className="small muted">{c.reminder}</p>
            <CTA />
          </div>
        </div>
      </div>
    </section>
  );
}
