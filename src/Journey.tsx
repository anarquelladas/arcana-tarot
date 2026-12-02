import { useCallback, useEffect, useRef, useState } from 'react';
import { cards, cardImage, figImage, emptyImage } from './data/cards';
import { stories } from './data/journey';
import boxes from './data/figBoxes.json';

const box = (id: number) => (boxes as Record<string, { l: number; t: number; r: number; b: number }>)[String(id).padStart(2, '0')];

/**
 * The Fool's Journey. The character is cut out of its card (which is left with an empty space), hangs from strings and
 * walks across to the next card while the backdrop melts into that card's; on the way it becomes the next card's
 * character, and on arrival the card is put back together exactly as it is.
 */
export default function Journey() {
  const [idx, setIdx] = useState(0); // card the story is on
  const [pos, setPos] = useState(0); // card the character is walking to / standing on
  const [walking, setWalking] = useState(false);
  const [ms, setMs] = useState(2200);
  const [width, setWidth] = useState(1200);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const measure = () => setWidth(window.innerWidth);
    measure();
    window.addEventListener('resize', measure);
    cards.forEach((c) => { [figImage(c), emptyImage(c)].forEach((u) => { new Image().src = u; }); }); // so nothing flashes mid-walk
    return () => { window.removeEventListener('resize', measure); timers.current.forEach(clearTimeout); };
  }, []);

  const mobile = width < 720;
  const slot = mobile ? 190 : 250; // the window shows exactly one card
  const cw = slot * 0.76;
  const ch = (cw * 1131) / 560;
  const top = mobile ? 52 : 62;

  const go = useCallback((to: number) => {
    if (walking || to < 0 || to >= cards.length || to === idx) return;
    const dur = Math.min(4200, 2200 + (Math.abs(to - idx) - 1) * 450);
    setMs(dur);
    setWalking(true);
    setPos(to);
    timers.current.push(window.setTimeout(() => { setIdx(to); setWalking(false); }, dur + 80));
  }, [walking, idx]);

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
  const shift = -(pos * slot);
  const reached = idx === cards.length - 1 && !walking;
  const bx = box(c.id);
  const stringTop = top - 8 + (bx.t / 100) * ch; // the strings run from the bar at the top of the stage down to the character's head

  return (
    <section aria-label="The Fool's Journey">
      <p className="lead">One story in twenty-two chapters. The Fool steps out of each card and walks to the next, becoming its character on the way.</p>

      <div className="journey">
      <div className="left">
      <div className={`stage${walking ? ' walking' : ''}`}
        style={{ ['--ms' as string]: `${ms}ms`, ['--slot' as string]: `${slot}px`, ['--top' as string]: `${top}px`, height: top + ch + 24 }}>
        {/* the backdrop of the card we leave melts into the backdrop of the card we reach */}
        <div className="bd bd-a" style={{ backgroundImage: `url(${cardImage(c)})` }} aria-hidden="true" />
        <div className={`bd bd-b${walking ? ' in' : ''}`} style={{ backgroundImage: `url(${cardImage(target)})` }} aria-hidden="true" />

        <div className="strip" style={{ transform: `translateX(${shift}px)` }}>
          {cards.map((k, i) => {
            const open = walking && (i === idx || i === pos); // the two cards in play have their character taken out
            return (
              <div key={k.id} className={`slot${i === pos ? ' here' : ''}`} style={{ left: i * slot }}>
                <img src={open ? emptyImage(k) : cardImage(k)} alt={!walking && i === idx ? k.name : ''} draggable={false} />
              </div>
            );
          })}

          <div className={`walker${walking ? ' on' : ''}`} style={{ left: (walking ? pos : idx) * slot + (slot - cw) / 2, top, width: cw, height: ch }} aria-hidden="true">
            <span className="bar" style={{ top: 8 - top }} />
            <svg className="strings" style={{ top: 8 - top, height: stringTop }} viewBox="0 0 100 100" preserveAspectRatio="none">
              {[0.25, 0.5, 0.75].map((f, k) => <line key={k} x1={[34, 50, 66][k]} y1="0" x2={bx.l + (bx.r - bx.l) * f} y2="100" />)}
            </svg>
            <span className="bob">
              <img className="fa" src={figImage(c)} alt="" draggable={false} />
              <img className="fb" src={figImage(target)} alt="" draggable={false} />
            </span>
          </div>
        </div>
      </div>

      <nav className="dots" aria-label="Chapters">
        {cards.map((k, i) => (
          <button key={k.id} className={`dot${i <= pos ? ' passed' : ''}${i === idx ? ' here' : ''}`} onClick={() => go(i)} disabled={walking}
            aria-label={`Go to ${k.name}`} aria-current={i === idx ? 'step' : undefined} title={`${k.numeral} · ${k.name}`} />
        ))}
      </nav>
      </div>

      <article className={`chapter ${walking ? 'away' : ''}`} aria-live="polite">
        <p className="caps small">Chapter {idx + 1} of {cards.length} · {c.numeral}</p>
        <h2>{c.name}</h2>
        <p className="meaning">{stories[c.id]}</p>
        <p className="becomes caps small">{idx === 0 ? 'The traveller begins' : `The traveller becomes ${c.name.replace(/^The /, 'the ')}`}</p>
        <div className="pager">
          <button onClick={() => go(idx - 1)} disabled={walking || idx === 0}>← {idx > 0 ? cards[idx - 1].name : 'Start'}</button>
          {reached
            ? <button onClick={() => go(0)}>Begin again ↺</button>
            : <button onClick={() => go(idx + 1)} disabled={walking}>{idx < cards.length - 1 ? `${cards[idx + 1].name} →` : ''}</button>}
        </div>
        <p className="hint small">← → to walk on · tap a dot to jump</p>
      </article>
      </div>
    </section>
  );
}
