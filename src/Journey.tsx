import { useCallback, useEffect, useRef, useState } from 'react';
import { cards, cardImage } from './data/cards';
import { stories } from './data/journey';

const GAP = 72; // px between stations on the path

/** The Fool's Journey: the traveller walks the path from card to card and becomes each one when he arrives. */
export default function Journey() {
  const [idx, setIdx] = useState(0); // card shown (and form of the traveller)
  const [pos, setPos] = useState(0); // station where the traveller stands on the path (moves first)
  const [phase, setPhase] = useState<'idle' | 'walking' | 'morph'>('idle');
  const [ms, setMs] = useState(1200);
  const [width, setWidth] = useState(360);
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const measure = () => setWidth(box.current?.clientWidth ?? 360);
    measure();
    window.addEventListener('resize', measure);
    return () => { window.removeEventListener('resize', measure); timers.current.forEach(clearTimeout); };
  }, []);

  const go = useCallback((to: number) => {
    if (phase !== 'idle' || to < 0 || to >= cards.length || to === idx) return;
    const dur = Math.min(2600, 700 + Math.abs(to - idx) * 380);
    setMs(dur);
    setPhase('walking');
    setPos(to);
    timers.current.push(window.setTimeout(() => { setIdx(to); setPhase('morph'); }, dur));
    timers.current.push(window.setTimeout(() => setPhase('idle'), dur + 900));
  }, [phase, idx]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(idx + 1);
      else if (e.key === 'ArrowLeft') go(idx - 1);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, idx]);

  const c = cards[idx];
  const shift = width / 2 - (pos * GAP + GAP / 2);
  const reached = idx === cards.length - 1 && phase === 'idle';

  return (
    <section aria-label="The Fool's Journey">
      <p className="lead">One story in twenty-two chapters. The Fool walks from card to card and becomes each of them in turn.</p>

      <div className={`path ${phase}`} ref={box} style={{ ['--ms' as string]: `${ms}ms` }}>
        <div className="path-track" style={{ width: cards.length * GAP, transform: `translateX(${shift}px)` }}>
          <span className="path-line" aria-hidden="true" />
          <span className="path-done" aria-hidden="true" style={{ width: pos * GAP + GAP / 2 }} />
          {cards.map((k, i) => (
            <button key={k.id} className={`stop${i <= pos ? ' passed' : ''}${i === idx ? ' here' : ''}`} style={{ left: i * GAP }}
              onClick={() => go(i)} disabled={phase !== 'idle'} aria-label={`Go to ${k.name}`} aria-current={i === idx ? 'step' : undefined}>
              <span className="dot" />
              <span className="num caps">{k.numeral}</span>
            </button>
          ))}
          <span className="walker" style={{ left: pos * GAP + GAP / 2 }} aria-hidden="true">
            <span className={`walker-fig ${phase}`} style={{ backgroundImage: `url(${cardImage(c)})` }} />
          </span>
        </div>
      </div>

      <article className="chapter" aria-live="polite">
        <div className={`chapter-card ${phase === 'walking' ? 'away' : ''}`}>
          <img key={c.id} src={cardImage(c)} alt={`${c.name}`} />
        </div>
        <div className={`chapter-text ${phase === 'walking' ? 'away' : ''}`}>
          <p className="caps small">Chapter {idx + 1} of {cards.length} · {c.numeral}</p>
          <h2>{c.name}</h2>
          <p className="meaning">{stories[c.id]}</p>
          <p className="becomes caps small">{idx === 0 ? 'The traveller begins' : `The traveller becomes ${c.name.replace(/^The /, 'the ')}`}</p>
          <div className="pager">
            <button onClick={() => go(idx - 1)} disabled={phase !== 'idle' || idx === 0}>← {idx > 0 ? cards[idx - 1].name : 'Start'}</button>
            {reached
              ? <button onClick={() => go(0)}>Begin again ↺</button>
              : <button onClick={() => go(idx + 1)} disabled={phase !== 'idle'}>{idx < cards.length - 1 ? `${cards[idx + 1].name} →` : ''}</button>}
          </div>
          <p className="hint small">← → to walk on · tap a station to jump</p>
        </div>
      </article>
    </section>
  );
}
