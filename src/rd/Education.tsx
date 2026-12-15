import { content } from '../data/content';
import { authorBio } from '../data/author';
import { Paras, Picture } from '../components/ui';
import { Expand, hasImage, Kicker, pad, Photo, Title } from './common';

/* Meet the author: one portrait, one story, one quote. */
export function Author() {
  const a = authorBio;
  return (
    <section className="rd-section rd-stone rd-author" id="author" aria-labelledby="author-title">
      <div className="rd-wrap rd-author-grid">
        <figure className="rd-author-portrait" data-reveal="image">
          <Picture name="author/dan-arubasa-2" alt="Dan Arubasa, author of THE MONEY GAME." sizes="(min-width: 1000px) 40vw, 90vw" />
        </figure>
        <div className="rd-author-copy">
          <Kicker>Meet the author</Kicker>
          <h2 id="author-title" className="rd-author-name" data-reveal>
            Dan Arubasa
          </h2>
          <p className="rd-author-role">Author of The Money Game</p>
          <div className="rd-prose">
            <Paras items={a.intro} />
          </div>
          <blockquote className="rd-quote" data-reveal>
            <p>{a.quote}</p>
            <footer>Dan Arubasa</footer>
          </blockquote>
          <dl className="rd-author-facts">
            <div>
              <dt>Vision</dt>
              <dd>{a.vision}</dd>
            </div>
            <div>
              <dt>Mission</dt>
              <dd>{a.mission}</dd>
            </div>
          </dl>
          <Expand summary="Read Dan's full biography" className="rd-author-more">
            <div className="rd-prose">
              <Paras items={a.full} />
            </div>
          </Expand>
        </div>
      </div>
    </section>
  );
}

/* What we were taught, and what we were never taught. */
export function Taught() {
  const c = content.comparison;
  const o = content.offer;
  return (
    <section className="rd-section rd-porcelain rd-taught" aria-labelledby="taught-title">
      <div className="rd-wrap">
        <div className="rd-head-center">
          <Kicker>The education gap</Kicker>
          <Title id="taught-title" lines={c.statement} />
        </div>
        <div className="rd-two-col">
          <div className="rd-col" data-reveal>
            <h3 className="rd-col-title">{c.taughtTitle}</h3>
            <ul className="rd-lines">
              {c.taught.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="rd-col rd-col-accent" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <h3 className="rd-col-title">{c.notTaughtTitle}</h3>
            <ul className="rd-lines">
              {c.notTaught.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="rd-taught-after">
          <p className="rd-lede rd-center">{c.bridge}</p>
          <div className="rd-prose rd-columns" data-reveal>
            <Paras items={[...c.support, ...o.body]} />
          </div>
          <p className="rd-turn" data-reveal>
            {o.turn}
          </p>
        </div>
      </div>
    </section>
  );
}

/* Two journeys and seven consequences, in one connected sequence. */
export function Consequences() {
  const c = content.consequences;
  const wide = hasImage('images/two-households');
  return (
    <section className="rd-section rd-ivory rd-conseq" aria-labelledby="conseq-title">
      <div className="rd-wrap">
        <div className="rd-head-split">
          <div>
            <Kicker>{c.eyebrow}</Kicker>
            <Title id="conseq-title" lines={c.headline} />
          </div>
          <div className="rd-prose" data-reveal>
            <Paras items={c.story} />
          </div>
        </div>
      </div>
      {wide && (
        <div className="rd-wide">
          <Photo name="images/two-households" alt="Two households at home, each with a different approach to money." sizes="100vw" />
        </div>
      )}
      <div className="rd-wrap">
        <div className="rd-journeys">
          {[c.journeyA, c.journeyB].map((j, i) => (
            <div className={`rd-journey ${i === 0 ? 'is-a' : 'is-b'}`} key={j.label} data-reveal style={{ ['--d' as string]: `${i * 120}ms` }}>
              <p className="rd-journey-label">{j.label}</p>
              <p className="rd-journey-caption">{j.caption}</p>
              <ol className="rd-path">
                {j.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <div className="rd-journey-after">
          <div className="rd-prose">
            <Paras items={c.after} />
          </div>
          <p className="rd-small rd-muted">{c.note}</p>
        </div>
        <div className="rd-seven">
          <p className="rd-seven-intro">{c.sevenIntro}</p>
          <div className="rd-seven-list">
            {c.seven.map((s, i) => (
              <Expand key={i} num={pad(i + 1)} summary={s.title}>
                <p>{s.body}</p>
              </Expand>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* What will your children learn about money from you? */
export function Generations() {
  const c = content.consequences;
  return (
    <section className="rd-section rd-champagne rd-gen" aria-labelledby="gen-title">
      <div className="rd-bleed rd-bleed-right">
        <figure className="rd-bleed-media" data-reveal="image">
          <Picture name="images/family-savings" alt="A mother and her daughter counting coins into a savings jar at home." sizes="(min-width: 1000px) 50vw, 100vw" />
        </figure>
        <div className="rd-bleed-copy">
          <Kicker>A legacy</Kicker>
          <Title id="gen-title" lines={['What Will Your Children Learn', '*About Money From You?*']} />
          <p className="rd-statement" data-reveal>
            {c.legacyStatement.join(' ').replace(/\*/g, '')}
          </p>
          <div className="rd-prose">
            <Paras items={c.legacyBody} />
          </div>
        </div>
      </div>
    </section>
  );
}
