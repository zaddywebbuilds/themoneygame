import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { content } from '../data/content';
import { modules } from '../data/curriculum';
import { outcomes, quiz, quizAnswers, quizGoFurther, recommend } from '../data/conversion';
import { naira, siteConfig } from '../data/siteConfig';
import { CTA, Paras, Picture } from '../components/ui';
import { track } from '../analytics';
import { Expand, hasImage, Kicker, pad, Photo, Title } from './common';

const titleOf = (n: number) => modules.flatMap((m) => m.chapters).find((c) => c.number === n)?.title ?? '';

/* You work hard for your money. Where does it go? */
export function Story() {
  const g = content.gap;
  const moments = ['The Salary Alert.', 'The Responsibilities.', 'The Unexpected Expenses.', 'Waiting for Another Payday.'];
  return (
    <section className="rd-section rd-porcelain rd-story" aria-labelledby="story-title">
      <div className="rd-bleed">
        <figure className="rd-bleed-media" data-reveal="image">
          <Picture name="images/payday" alt="A man at his table at night, reading his phone beside a pile of bills." sizes="(min-width: 1000px) 50vw, 100vw" />
        </figure>
        <div className="rd-bleed-copy">
          <Kicker>The month, every month</Kicker>
          <Title id="story-title" lines={['You Work Hard for Your Money.', '*But Where Does It All Go?*']} />
          <div className="rd-prose">
            <Paras items={content.hero.intro} />
          </div>
          <ol className="rd-moments">
            {moments.map((m, i) => (
              <li key={m} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span>{pad(i + 1)}</span>
                {m}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="rd-wrap rd-gap">
        <div className="rd-gap-head">
          <Kicker>{g.eyebrow}</Kicker>
          <Title lines={g.headline} as="h3" className="rd-title-sub" />
        </div>
        <div className="rd-gap-body rd-prose rd-columns" data-reveal>
          <Paras items={g.body} />
        </div>
        <blockquote className="rd-pull" data-reveal>
          <p>{g.question}</p>
        </blockquote>
      </div>
    </section>
  );
}

/* What could change: situations the reader recognises, with the lesson for each. */
export function Transformation() {
  const photo = hasImage('images/transformation');
  return (
    <section className={`rd-section rd-ivory rd-transform ${photo ? 'has-photo' : ''}`} id="outcomes" aria-labelledby="outcomes-title">
      <div className="rd-wrap rd-transform-grid">
        <div className="rd-transform-head">
          <Kicker>What you will learn to do differently</Kicker>
          <Title id="outcomes-title" lines={['Imagine Feeling More Confident', '*About Every Financial Decision You Make.*']} />
          <Photo name="images/transformation" alt="A man planning his finances at home on a calm morning, with a notebook and calculator." sizes="(min-width: 1000px) 44vw, 100vw" className="rd-transform-photo" />
          <p className="rd-small rd-muted">These are the topics the lessons cover. Results depend on what each reader does with them.</p>
        </div>
        <div className="rd-transform-list">
          <p className="rd-list-cols" aria-hidden="true">
            <span>If this sounds like you</span>
            <span>Open to see the lesson</span>
          </p>
          {outcomes.map((o, i) => (
            <Expand key={i} num={pad(i + 1)} summary={o.situation}>
              <p>{o.learn}</p>
              <p className="rd-chapters">
                Chapter{o.chapters.length > 1 ? 's' : ''} {o.chapters.map(pad).join(', ')}
              </p>
            </Expand>
          ))}
          <div className="rd-actions">
            <CTA where="outcomes" />
            <a className="rd-link" href="#money-check">
              Take the 30-second money check <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* The 30-second money check, as a calm editorial questionnaire. Runs only in the browser. */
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
  const photo = hasImage('images/assessment');
  return (
    <section className={`rd-section rd-champagne rd-check ${photo ? 'has-photo' : ''}`} id="money-check" aria-labelledby="mc-title">
      <div className="rd-wrap rd-check-grid">
        <div className="rd-check-intro">
          <Photo name="images/assessment" alt="A journal, calculator, pen and phone on a desk." sizes="(min-width: 1000px) 40vw, 100vw" className="rd-check-photo" />
          <Kicker>The 30-second money check</Kicker>
          <Title id="mc-title" lines={['How Well Do You', '*Really Understand Money?*']} />
          <p className="rd-lede">Answer five simple questions and discover which Money Game lessons may be most relevant to your current financial situation.</p>
          <p className="rd-small rd-muted">Your answers stay on your phone or computer. Nothing is sent or saved. This is a guide to the lessons, not financial advice.</p>
        </div>
        <div className="rd-check-panel" aria-live="polite">
          {!done ? (
            <>
              <div className="rd-progress" aria-hidden="true">
                <span style={{ width: `${(step / quiz.length) * 100}%` }} />
              </div>
              <p className="rd-check-count">
                Question {step + 1} of {quiz.length}
              </p>
              <h3 className="rd-check-q" key={step}>
                {quiz[step].question}
              </h3>
              <div className="rd-options" role="group" aria-label="Your answer">
                {quizAnswers.map((a, i) => (
                  <button type="button" key={a} className={answers[step] === i ? 'is-active' : undefined} aria-pressed={answers[step] === i} onClick={() => answer(i)}>
                    <span className="rd-option-dot" aria-hidden="true" />
                    {a}
                  </button>
                ))}
              </div>
              <div className="rd-check-nav">
                <button type="button" className="rd-link" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
                  <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" /> Previous
                </button>
                {answers[step] !== null && (
                  <button type="button" className="rd-link" onClick={() => setStep((s) => s + 1)}>
                    Next <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="rd-check-count">Your recommended starting point</p>
              <h3 className="rd-check-q">
                {allYes ? 'You already have a good base. These lessons take you further.' : `Based on your answers, start with these ${shownPicks.length} lessons.`}
              </h3>
              <ol className="rd-picks">
                {shownPicks.map((n) => (
                  <li key={n}>
                    <span>{pad(n)}</span>
                    {titleOf(n)}
                  </li>
                ))}
              </ol>
              <div className="rd-actions">
                <CTA where="money-check">Get all 30 lessons for {naira(siteConfig.registrationPrice)}</CTA>
                <button type="button" className="rd-link" onClick={() => recommend(shownPicks)}>
                  See them in the 30 lessons <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
              <button type="button" className="rd-link rd-restart" onClick={restart}>
                <RotateCcw size={14} strokeWidth={1.5} aria-hidden="true" /> Start again
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
