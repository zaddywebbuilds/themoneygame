import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { content } from '../data/content';
import { agricultureBooks, books, wealthBooks, type Book } from '../data/bonuses';
import { naira } from '../data/siteConfig';
import { CTA, Paras, Picture, Rich } from '../components/ui';
import { hasImage, Kicker, Photo, Title } from './common';

/** A short shelf title, taken from each book's full title. */
const shortTitle = (b: Book) => {
  const m = b.title.match(/Dollars (.+?) Industry$/);
  if (m) return m[1];
  return b.title.replace(/^How to Retire Rich in Africa: /, '');
};
/** The first sentence of the book's own description. */
const firstLine = (b: Book) => (b.description.match(/^.+?[.!?](\s|$)/)?.[0] ?? b.description).trim();
const scale = (b: Book) => b.title.match(/\$\d+ Billion/)?.[0];

function BookModal({ book, dialogRef }: { book: Book | null; dialogRef: React.RefObject<HTMLDialogElement | null> }) {
  const close = () => dialogRef.current?.close();
  return (
    <dialog
      ref={dialogRef}
      className="rd-modal"
      aria-labelledby="rd-book-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <button type="button" className="rd-modal-close" onClick={close} aria-label="Close">
        <X size={18} strokeWidth={1.5} aria-hidden="true" />
      </button>
      {book && (
        <div className="rd-modal-body">
          <figure className="rd-modal-media">
            <Picture name={`books/${book.slug}-devices`} alt={`${book.title}, shown as a book, on a tablet and on a phone.`} sizes="(min-width: 800px) 42vw, 90vw" />
          </figure>
          <div className="rd-modal-copy">
            <p className="rd-kicker">Bonus eBook {book.number}</p>
            <h3 id="rd-book-title">{book.title}</h3>
            {book.tagline && <p className="rd-modal-tag">{book.tagline}</p>}
            <p>{book.description}</p>
            <p className="rd-modal-value">
              <span>Stated value {naira(book.value)}</span>
              <span>Included as a founding bonus</span>
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Shelf({ list, title, kicker, photo, photoAlt, open }: { list: Book[]; title: string[]; kicker: string; photo: string; photoAlt: string; open: (b: Book) => void }) {
  const has = hasImage(photo);
  return (
    <div className={`rd-collection ${has ? 'has-photo' : ''}`}>
      <Photo name={photo} alt={photoAlt} sizes="100vw" className="rd-collection-photo" />
      <div className="rd-collection-head">
        <Kicker>{kicker}</Kicker>
        <Title lines={title} as="h3" className="rd-title-sub" />
      </div>
      <ul className="rd-books">
        {list.map((b, i) => (
          <li key={b.slug} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
            <button type="button" className={`rd-book-cover${b.slug === 'hedge-funding' ? ' is-white' : ''}`} onClick={() => open(b)} aria-haspopup="dialog" aria-label={`View details: ${b.title}`}>
              <Picture name={`books/${b.slug}-cut`} alt="" sizes="(min-width: 1000px) 15vw, 42vw" />
            </button>
            <p className="rd-book-num">Bonus {b.number}</p>
            <h4 className="rd-book-title">{shortTitle(b)}</h4>
            {scale(b) && <p className="rd-book-scale">A {scale(b)} global industry</p>}
            <p className="rd-book-line">{firstLine(b)}</p>
            <p className="rd-book-foot">
              <span>{naira(b.value)}</span>
              <button type="button" className="rd-link" onClick={() => open(b)} aria-haspopup="dialog">
                View details
              </button>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* The bonus library: ten real covers, two collections, details on request. */
export function Library() {
  const c = content.bonuses;
  const ref = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Book | null>(null);
  const open = (b: Book) => {
    setCurrent(b);
    requestAnimationFrame(() => ref.current?.showModal());
  };
  const fan = [books[5], books[0], books[7], books[2], books[9], books[4], books[6], books[1], books[8], books[3]];
  return (
    <section className="rd-section rd-porcelain rd-library" id="bonuses" aria-labelledby="library-title">
      <div className="rd-wrap">
        <div className="rd-library-intro">
          <div className="rd-library-copy">
            <Kicker>{c.eyebrow}</Kicker>
            <Title id="library-title" lines={c.headline} />
            <p className="rd-subtitle">{c.subheadline}</p>
            <div className="rd-prose">
              <Paras items={c.intro} />
            </div>
          </div>
          <div className="rd-library-stack" aria-hidden="true">
            {fan.map((b, i) => (
              <span key={b.slug} className="rd-stack-book" style={{ ['--i' as string]: i }}>
                <Picture name={`books/${b.slug}-cut`} alt="" sizes="(min-width: 1000px) 11vw, 22vw" />
              </span>
            ))}
          </div>
        </div>
        <Shelf
          list={agricultureBooks}
          title={c.agricultureTitle}
          kicker="Collection one · Bonus eBooks 01 to 05"
          photo="images/agriculture-produce"
          photoAlt="Ginger, beans, potatoes and bananas arranged on a wooden table in natural light."
          open={open}
        />
        <Shelf
          list={wealthBooks}
          title={c.wealthTitle}
          kicker="Collection two · Bonus eBooks 06 to 10"
          photo="images/executive-workspace"
          photoAlt="A calm desk with books, investment documents and a notebook."
          open={open}
        />
        <div className="rd-worth" data-reveal>
          <div className="rd-worth-figure">
            <span className="rd-worth-amount">{naira(50000)}</span>
            <span>Combined stated value of the ten bonus eBooks</span>
          </div>
          <div className="rd-worth-copy">
            <h3>{c.worthTitle}</h3>
            {c.worth.map((t, i) => (
              <p key={i}>
                <Rich text={t} />
              </p>
            ))}
            <p className="rd-small rd-muted">{c.reminder}</p>
            <CTA where="bonuses">Get the book, videos and bonuses</CTA>
          </div>
        </div>
      </div>
      <BookModal book={current} dialogRef={ref} />
    </section>
  );
}
