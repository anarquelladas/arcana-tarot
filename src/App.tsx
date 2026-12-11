import { useCallback, useEffect, useRef, useState } from 'react';
import { cards, cardImage, type Card } from './data/cards';
import Journey from './Journey';
import Quiz from './Quiz';
import Minor from './Minor';
import { lore } from './data/lore';

type View = 'study' | 'minor' | 'journey' | 'draw' | 'quiz';

// pocos objetos metalicos colgados de algunas cartas (uno por carta, sutiles)
const TRINKETS: Record<number, string> = {
  0: 'acorn', 1: 'ring', 2: 'moon', 3: 'heart', 4: 'crest', 5: 'cross', 6: 'locket',
  9: 'compass', 10: 'coin', 11: 'key', 13: 'hand', 15: 'padlock', 17: 'star', 18: 'eye', 20: 'feather',
}

export default function App() {
  const [view, setView] = useState<View>('study');
  return (
    <>
      <div className="sky" aria-hidden="true" />
      {/* marco de la pagina: los lados de un cartucho de rocalla recorren los bordes (una pieza, espejada por CSS) */}
      <div className="frame" aria-hidden="true">
        <span className="o corner tl" /><span className="o corner tr" />
        <span className="fr top" /><span className="fr sl" /><span className="fr sr" /><span className="fr bot" />
      </div>
      <header className="top">
        <h1>Arcana Sacra</h1>
        <p className="sub caps">a tarot study companion</p>
        <nav className="tabs" aria-label="Sections">
          <button className={view === 'study' ? 'on' : ''} onClick={() => setView('study')} aria-pressed={view === 'study'}>Study the cards</button>
          <button className={view === 'minor' ? 'on' : ''} onClick={() => setView('minor')} aria-pressed={view === 'minor'}>Minor arcana</button>
          <button className={view === 'journey' ? 'on' : ''} onClick={() => setView('journey')} aria-pressed={view === 'journey'}>The Fool&rsquo;s journey</button>
          <button className={view === 'draw' ? 'on' : ''} onClick={() => setView('draw')} aria-pressed={view === 'draw'}>Draw a spread</button>
          <button className={view === 'quiz' ? 'on' : ''} onClick={() => setView('quiz')} aria-pressed={view === 'quiz'}>Test yourself</button>
        </nav>
      </header>
      <main>{view === 'study' ? <Study /> : view === 'minor' ? <Minor /> : view === 'journey' ? <Journey /> : view === 'quiz' ? <Quiz /> : <Draw />}</main>
      <footer className="foot">
        Card images: Tarot de Marseille by Nicolas Conver (1760), via Tarot World Project, Wikimedia Commons (CC BY-SA 4.0); adapted as ink engravings, shared under the same licence. Ornaments: Jean-François de Cuvilliés, engravings (1738, public domain; Google Art Project, Cooper Hewitt). Page frame and metal charms generated with Google Gemini by the site owner. Meanings written for this project.
        <br />
        Part of the <a href="https://arcanasacra.net">Arcana Sacra</a> portfolio.
      </footer>
    </>
  );
}

/* ───────── Study ───────── */

function Study() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section aria-label="The Major Arcana">
      <p className="lead">Twenty-two cards, twenty-two thresholds. Open a card to read what it says upright and reversed.</p>
      <ul className="grid">
        {cards.map((c, i) => (
          <li key={c.id}>
            <button className="tile" onClick={() => setOpen(i)} aria-label={`${c.name}, open meaning`}>
              <img src={cardImage(c)} alt="" loading="lazy" />
              {TRINKETS[c.id] && <img className={`trinket t${c.id % 2}`} src={`/trinkets/${TRINKETS[c.id]}.webp`} alt="" aria-hidden="true" />}
              <span className="tile-name caps">{c.numeral} · {c.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Reader index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
    </section>
  );
}

function Reader({ index, onClose, onMove }: { index: number; onClose: () => void; onMove: (i: number) => void }) {
  const c = cards[index];
  const [rev, setRev] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => { setRev(false); onMove((index + d + cards.length) % cards.length); }, [index, onMove]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; prev?.focus(); };
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'r' || e.key === 'R') setRev((v) => !v);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, onClose]);

  const side = rev ? c.reversed : c.upright;
  return (
    <div className="veil" onClick={onClose}>
      <article className="reader" role="dialog" aria-modal="true" aria-label={c.name} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="x" onClick={onClose} aria-label="Close">×</button>
        <div className="reader-card">
          <img className={rev ? 'flipped' : ''} src={cardImage(c)} alt={`${c.name}${rev ? ', reversed' : ''}`} />
        </div>
        <div className="reader-text">
          <p className="caps small">{c.numeral} · {c.ruler}</p>
          <h2>{c.name}</h2>
          <div className="switch" role="group" aria-label="Orientation">
            <button className={!rev ? 'on' : ''} onClick={() => setRev(false)} aria-pressed={!rev}>Upright</button>
            <button className={rev ? 'on' : ''} onClick={() => setRev(true)} aria-pressed={rev}>Reversed</button>
          </div>
          <ul className="chips">{side.keywords.map((k) => <li key={k}>{k}</li>)}</ul>
          <p className="meaning">{side.meaning}</p>
          <p className="question"><span className="caps small">Sit with this</span><br />{c.question}</p>
          <Lore id={c.id} onJump={(id) => { setRev(false); onMove(cards.findIndex((x) => x.id === id)); }} />
          <div className="pager">
            <button onClick={() => go(-1)} aria-label="Previous card">← {cards[(index + cards.length - 1) % cards.length].name}</button>
            <button onClick={() => go(1)} aria-label="Next card">{cards[(index + 1) % cards.length].name} →</button>
          </div>
          <p className="hint small">← → to browse · R to flip · Esc to close</p>
        </div>
      </article>
    </div>
  );
}

function Lore({ id, onJump }: { id: number; onJump: (id: number) => void }) {
  const l = lore[id];
  if (!l) return null;
  return (
    <div className="lore">
      <dl className="corr">
        <div><dt>Element</dt><dd>{l.element}</dd></div>
        {l.planetOrSign !== l.element && <div><dt>Ruled by</dt><dd>{l.planetOrSign}</dd></div>}
        <div><dt>Hebrew</dt><dd><span className="glyph" lang="he">{l.hebrew.glyph}</span> {l.hebrew.name}, &ldquo;{l.hebrew.meaning}&rdquo;</dd></div>
        <div><dt>Tree of Life</dt><dd>Path {l.path.number} · {l.path.from} to {l.path.to}</dd></div>
      </dl>
      <p className="caps small">In the engraving</p>
      <ul className="syms">{l.symbols.map((s) => <li key={s.what}><strong>{s.what}.</strong> {s.meaning}</li>)}</ul>
      <p className="caps small">The shadow</p>
      <p className="shadow">{l.shadow}</p>
      <p className="caps small">Pairs well with</p>
      <ul className="pairs">{l.combos.map((c) => { const o = cards.find((x) => x.id === c.with)!; return <li key={c.with}><button onClick={() => onJump(c.with)}>{o.name}</button><span>{c.text}</span></li>; })}</ul>
    </div>
  );
}

/* ───────── Draw ───────── */

interface Drawn { card: Card; reversed: boolean; shown: boolean }
const POSITIONS: Record<number, string[]> = { 1: ['The card of the moment'], 3: ['Past', 'Present', 'Future'] };

function shuffle<T>(a: readonly T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function Draw() {
  const [n, setN] = useState<1 | 3>(3);
  const [hand, setHand] = useState<Drawn[] | null>(null);
  const [focus, setFocus] = useState(0);

  const deal = (count: 1 | 3 = n) => {
    setN(count);
    setFocus(0);
    setHand(shuffle(cards).slice(0, count).map((card) => ({ card, reversed: Math.random() < 0.4, shown: false })));
  };
  const reveal = (i: number) => {
    setFocus(i);
    setHand((h) => h && h.map((d, k) => (k === i ? { ...d, shown: true } : d)));
  };
  const f = hand?.[focus];
  const allShown = hand?.every((d) => d.shown);

  return (
    <section aria-label="Draw a spread">
      <p className="lead">Hold a question in mind, choose a spread, and let the deck answer. Reversed cards appear about two times in five.</p>
      <div className="switch center" role="group" aria-label="Spread size">
        <button className={n === 1 ? 'on' : ''} onClick={() => deal(1)} aria-pressed={n === 1}>One card</button>
        <button className={n === 3 ? 'on' : ''} onClick={() => deal(3)} aria-pressed={n === 3}>Past · Present · Future</button>
      </div>

      {!hand ? (
        <div className="deck-wrap"><button className="cta" onClick={() => deal()}>Shuffle and draw</button></div>
      ) : (
        <>
          <ul className={`spread n${hand.length}`}>
            {hand.map((d, i) => (
              <li key={d.card.id + '-' + i}>
                <p className="caps small pos">{POSITIONS[hand.length][i]}</p>
                <button className={`flip${d.shown ? ' shown' : ''}${focus === i && d.shown ? ' focus' : ''}`} onClick={() => (d.shown ? setFocus(i) : reveal(i))}
                  aria-label={d.shown ? `${d.card.name}${d.reversed ? ' reversed' : ''}: show reading` : `Reveal card ${i + 1}`}>
                  <span className="face back"><span className="moon">☾</span></span>
                  <span className="face front">
                    <img className={d.reversed ? 'flipped' : ''} src={cardImage(d.card)} alt={d.shown ? `${d.card.name}${d.reversed ? ', reversed' : ''}` : ''} />
                  </span>
                </button>
                {d.shown && <p className="caps small nm">{d.card.name}{d.reversed ? ' · reversed' : ''}</p>}
              </li>
            ))}
          </ul>
          <div className="actions">
            {!allShown && <button className="ghost" onClick={() => setHand((h) => h && h.map((d) => ({ ...d, shown: true })))}>Reveal all</button>}
            <button className="ghost" onClick={() => deal()}>Shuffle again</button>
          </div>
          {f?.shown && (
            <article className="reading" aria-live="polite">
              <p className="caps small">{POSITIONS[hand.length][focus]} · {f.card.numeral}</p>
              <h2>{f.card.name} <em>{f.reversed ? 'reversed' : 'upright'}</em></h2>
              <ul className="chips">{(f.reversed ? f.card.reversed : f.card.upright).keywords.map((k) => <li key={k}>{k}</li>)}</ul>
              <p className="meaning">{(f.reversed ? f.card.reversed : f.card.upright).meaning}</p>
              <p className="question"><span className="caps small">Sit with this</span><br />{f.card.question}</p>
            </article>
          )}
        </>
      )}
    </section>
  );
}
