import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { modules } from '../data/curriculum';
import { contributionAmounts, contributionYears, outcomes, quiz, quizAnswers, quizGoFurther, recommend } from '../data/conversion';
import { naira, siteConfig } from '../data/siteConfig';
import { CTA, Eyebrow, Headline } from '../components/ui';
import { track } from '../analytics';

const pad = (n: number) => String(n).padStart(2, '0');
const titleOf = (n: number) => modules.flatMap((m) => m.chapters).find((c) => c.number === n)?.title ?? '';

/* Compact section menu, shown once the visitor has scrolled past the hero. */
export function SectionNav() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  const links: [string, string][] = [
    ['#curriculum', 'Inside the Book'],
    ['#money-check', 'Money Check'],
    ['#bonuses', 'Bonuses'],
    ['#author', 'About Dan'],
    ['#register', 'Pricing'],
    ['#faq', 'FAQs'],
  ];
  return (
    <nav className={`section-nav ${shown ? 'is-shown' : ''}`} aria-label="Page sections">
      <div className="wrap section-nav-inner">
        <a href="#top" className="section-nav-brand">The Money Game</a>
        <ul>
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <CTA className="section-nav-cta" where="nav">Get access</CTA>
      </div>
    </nav>
  );
}

/* What could change when you finally understand money. */
export function Outcomes() {
  return (
    <section className="section ivory outcomes" id="outcomes" aria-labelledby="outcomes-title">
      <div className="wrap">
        <div className="outcomes-head">
          <Eyebrow>What you will learn to do differently</Eyebrow>
          <Headline id="outcomes-title" lines={['What Could Change When You', '*Finally Understand Money?*']} className="h1" />
        </div>
        <div className="outcomes-table" role="table" aria-label="Situations and what you will learn">
          <div className="outcomes-row outcomes-labels" role="row">
            <span role="columnheader" className="caps">If this sounds like you</span>
            <span role="columnheader" className="caps">What you will learn</span>
          </div>
          {outcomes.map((o, i) => (
            <div className="outcomes-row" role="row" key={i} data-reveal style={{ ['--d' as string]: `${i * 50}ms` }}>
              <span role="cell" className="outcomes-situation">
                <span className="outcomes-n">{pad(i + 1)}</span>
                {o.situation}
              </span>
              <span role="cell" className="outcomes-learn">
                {o.learn}
                <span className="outcomes-ch caps">Chapter{o.chapters.length > 1 ? 's' : ''} {o.chapters.map(pad).join(', ')}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="small muted outcomes-note">These are the topics the lessons cover. Results depend on what each reader does with them.</p>
        <div className="cta-row outcomes-cta" data-reveal>
          <CTA where="outcomes" />
          <a className="text-link" href="#money-check">
            Take the 30-second money check <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* The 30-second money check: five questions, chapters picked from the answers. Runs only in the browser. */
export function MoneyCheck() {
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null));
  const [step, setStep] = useState(0);
  const done = step >= quiz.length;

  const picks = useMemo(() => {
    const set: number[] = [];
    quiz.forEach((q, i) => {
      if (answers[i] !== null && answers[i] !== 0) q.chapters.forEach((c) => !set.includes(c) && set.push(c));
    });
    return set.sort((a, b) => a - b);
  }, [answers]);
  const allYes = done && picks.length === 0;
  const shownPicks = allYes ? quizGoFurther : picks;

  const answer = (a: number) => {
    setAnswers((prev) => prev.map((v, i) => (i === step ? a : v)));
    setStep((s) => {
      const next = s + 1;
      if (next >= quiz.length) track('money_check_completed');
      return next;
    });
  };
  const restart = () => {
    setAnswers(quiz.map(() => null));
    setStep(0);
  };

  return (
    <section className="section dark ambient grain money-check" id="money-check" aria-labelledby="mc-title">
      <div className="wrap mc-grid">
        <div className="mc-copy">
          <Eyebrow>The 30-second money check</Eyebrow>
          <Headline id="mc-title" lines={['How Well Do You', '*Really Understand Money?*']} className="h1" />
          <p className="lede" data-reveal>
            Answer five simple questions and discover which Money Game lessons may be most relevant to your current financial situation.
          </p>
          <p className="small mc-private" data-reveal>
            Your answers stay on your phone or computer. Nothing is sent or saved. This is a guide to the lessons, not financial advice.
          </p>
        </div>
        <div className="mc-card plate" aria-live="polite">
          {!done ? (
            <>
              <div className="mc-progress" aria-hidden="true">
                {quiz.map((_, i) => (
                  <span key={i} className={i < step ? 'is-done' : i === step ? 'is-now' : undefined} />
                ))}
              </div>
              <p className="caps mc-count">
                Question {step + 1} of {quiz.length}
              </p>
              <h3 className="display mc-question" key={step}>
                {quiz[step].question}
              </h3>
              <div className="mc-answers" role="group" aria-label="Your answer">
                {quizAnswers.map((a, i) => (
                  <button type="button" key={a} className={answers[step] === i ? 'is-active' : undefined} aria-pressed={answers[step] === i} onClick={() => answer(i)}>
                    {a}
                  </button>
                ))}
              </div>
              <div className="mc-nav">
                <button type="button" className="text-link" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
                  <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" /> Previous
                </button>
                {answers[step] !== null && (
                  <button type="button" className="text-link" onClick={() => setStep((s) => s + 1)}>
                    Next <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="caps mc-count">Your recommended starting point</p>
              <h3 className="display mc-question">
                {allYes ? 'You already have a good base. These lessons take you further.' : `Based on your answers, start with these ${shownPicks.length} lessons.`}
              </h3>
              <ol className="mc-picks">
                {shownPicks.map((n) => (
                  <li key={n}>
                    <span className="mc-pick-n">{pad(n)}</span>
                    <span>{titleOf(n)}</span>
                  </li>
                ))}
              </ol>
              <div className="mc-actions">
                <button type="button" className="btn btn-outline btn-cta" onClick={() => recommend(shownPicks)}>
                  <span>Explore my recommended lessons</span>
                  <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" />
                </button>
                <CTA where="money-check">Get all 30 lessons for {naira(siteConfig.registrationPrice)}</CTA>
              </div>
              <button type="button" className="text-link mc-restart" onClick={restart}>
                <RotateCcw size={15} strokeWidth={1.6} aria-hidden="true" /> Start again
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* What could consistency look like over time? Contributions only, no returns. */
export function Contributions() {
  const [amount, setAmount] = useState(25000);
  const [field, setField] = useState('25000');
  const [years, setYears] = useState(10);
  const total = amount * 12 * years;
  const maxTotal = amount * 12 * contributionYears[contributionYears.length - 1] || 1;
  const set = (n: number) => {
    const v = Math.max(0, Math.min(10000000, Math.round(Number.isFinite(n) ? n : 0)));
    setAmount(v);
    setField(String(v));
    track('savings_illustration_used');
  };
  return (
    <section className="section beige contributions" id="consistency" aria-labelledby="ct-title">
      <div className="wrap ct-grid">
        <div className="ct-copy">
          <Eyebrow>A simple illustration</Eyebrow>
          <Headline id="ct-title" lines={['What Could Consistency', '*Look Like Over Time?*']} className="h1" />
          <p className="lede" data-reveal>
            Pick an amount you could set aside each month and a number of years.
          </p>
          <div className="ct-controls" data-reveal>
            <p className="caps ct-label" id="ct-amount-label">Monthly amount</p>
            <div className="ct-chips" role="group" aria-labelledby="ct-amount-label">
              {contributionAmounts.map((n) => (
                <button type="button" key={n} className={amount === n ? 'is-active' : undefined} aria-pressed={amount === n} onClick={() => set(n)}>
                  {naira(n)}
                </button>
              ))}
            </div>
            <label className="ct-custom">
              <span className="small">Or type your own amount (₦)</span>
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
            <p className="caps ct-label" id="ct-years-label">Number of years</p>
            <div className="ct-chips" role="group" aria-labelledby="ct-years-label">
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
          </div>
        </div>
        <div className="ct-card plate" aria-live="polite">
          <p className="caps">Total contributions</p>
          <p className="ct-total">{naira(total)}</p>
          <p className="small ct-sum">
            {naira(amount)} × 12 months × {years} {years === 1 ? 'year' : 'years'}
          </p>
          <div className="ct-bars" aria-hidden="true">
            {contributionYears.map((y) => (
              <span key={y} className={`ct-bar${y === years ? ' is-active' : ''}`} style={{ ['--h' as string]: `${Math.max(3, ((amount * 12 * y) / maxTotal) * 100)}%` }}>
                <span className="ct-fill" />
                <span className="ct-y">{y}y</span>
              </span>
            ))}
          </div>
          <p className="small ct-note">
            This illustration shows contributions alone. It excludes investment returns, fees and the effect of inflation.
          </p>
          <p className="ct-turn">
            Now imagine understanding how consistency, time, inflation, investment risk and compound growth affect your financial future.
            <strong> Discover these principles in Chapters 06, 10, 11 and 15 of The Money Game.</strong>
          </p>
          <CTA className="btn-block" where="consistency" />
        </div>
      </div>
    </section>
  );
}
