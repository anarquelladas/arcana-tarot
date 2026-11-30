import { useCallback, useEffect, useRef, useState } from 'react';
import { cards, cardImage } from './data/cards';
import { stories } from './data/journey';

/**
 * The Fool's Journey. A marionette hangs from its strings above the row of cards: it walks across to the next card
 * while the row slides after it and the blurred backdrop melts into the next card's picture. On arrival the puppet
 * transforms into the figure of that card.
 */
export default function Journey() {
  const [idx, setIdx] = useState(0); // card the story is on
  const [pos, setPos] = useState(0); // card the puppet is heading to / standing on
  const [phase, setPhase] = useState<'idle' | 'walking' | 'morph'>('idle');
  const [ms, setMs] = useState(1800);
  const [width, setWidth] = useState(900);
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const measure = () => setWidth(box.current?.clientWidth ?? 900);
    measure();
    window.addEventListener('resize', measure);
    return () => { window.removeEventListener('resize', measure); timers.current.forEach(clearTimeout); };
  }, []);

  const slot = width < 720 ? 170 : 260;

  const go = useCallback((to: number) => {
    if (phase !== 'idle' || to < 0 || to >= cards.length || to === idx) return;
    const dur = Math.min(3600, 1500 + (Math.abs(to - idx) - 1) * 420);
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
  const target = cards[pos];
  const shift = width / 2 - (pos * slot + slot / 2);
  const reached = idx === cards.length - 1 && phase === 'idle';
  const walking = phase === 'walking';

  return (
    <section aria-label="The Fool's Journey">
      <p className="lead">One story in twenty-two chapters. The Fool walks from card to card, and becomes each of them in turn.</p>

      <div className={`stage ${phase}`} ref={box} style={{ ['--ms' as string]: `${ms}ms`, ['--slot' as string]: `${slot}px` }}>
        {/* the backdrop of the card we leave melts into the backdrop of the card we reach */}
        <div className="bd bd-a" style={{ backgroundImage: `url(${cardImage(c)})` }} aria-hidden="true" />
        <div className={`bd bd-b${walking ? ' in' : ''}`} style={{ backgroundImage: `url(${cardImage(target)})` }} aria-hidden="true" />

        <div className="strip" style={{ transform: `translateX(${shift}px)` }}>
          {cards.map((k, i) => (
            <div key={k.id} className={`slot${i === pos ? ' here' : ''}`} style={{ left: i * slot }}>
              <img src={cardImage(k)} alt={i === pos ? k.name : ''} loading={Math.abs(i - pos) < 4 ? 'eager' : 'lazy'} draggable={false} />
            </div>
          ))}

          {/* the marionette: crossbar and strings above, figure below */}
          <div className={`puppet ${phase}`} style={{ left: pos * slot + slot / 2 }} aria-hidden="true">
            <span className="bar" />
            <svg className="strings" viewBox="0 0 120 100" preserveAspectRatio="none">
              <line x1="22" y1="0" x2="60" y2="100" /><line x1="98" y1="0" x2="60" y2="100" />
              <line x1="8" y1="0" x2="22" y2="100" /><line x1="112" y1="0" x2="98" y2="100" /><line x1="60" y1="0" x2="60" y2="100" />
            </svg>
            <span className="body">
              <span className="arm l" /><span className="arm r" />
              <span className={`head ${phase}`} style={{ backgroundImage: `url(${cardImage(c)})` }} />
              <span className="torso" />
              <span className="leg l" /><span className="leg r" />
            </span>
          </div>
        </div>
      </div>

      <nav className="dots" aria-label="Chapters">
        {cards.map((k, i) => (
          <button key={k.id} className={`dot${i <= pos ? ' passed' : ''}${i === idx ? ' here' : ''}`} onClick={() => go(i)} disabled={phase !== 'idle'}
            aria-label={`Go to ${k.name}`} aria-current={i === idx ? 'step' : undefined} title={`${k.numeral} · ${k.name}`} />
        ))}
      </nav>

      <article className={`chapter ${walking ? 'away' : ''}`} aria-live="polite">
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
        <p className="hint small">← → to walk on · tap a dot to jump</p>
      </article>
    </section>
  );
}
