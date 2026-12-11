import { useMemo, useState } from 'react';
import { cards, cardImage, type Card } from './data/cards';
import { lore } from './data/lore';
import { suits, stages, minor } from './data/minor';

interface Question { prompt: string; image?: string; options: string[]; answer: string; note: string }

const ROUND = 10;
/** hide the card's own name so a prompt does not give the answer away */
const mask = (t: string, name: string) => t.replace(new RegExp(name, 'gi'), 'this card').replace(new RegExp(`\\b${name.replace(/^The /i, '')}\\b`, 'g'), 'this card').replace(/(^|[.!?"]\s+)this card/g, '$1This card');
/** "The Devil and the Lovers: desire in two forms." -> "Desire in two forms." (names would give the pair away) */
const gist = (t: string) => { const k = t.indexOf(': '); const r = k > 0 ? t.slice(k + 2) : t; return r.charAt(0).toUpperCase() + r.slice(1); };
const byId = (id: number) => cards.find((c) => c.id === id)!;
function shuffle<T>(a: readonly T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
/** the correct answer plus 3 wrong ones, shuffled */
const choices = (right: string, pool: string[]) => shuffle([right, ...shuffle([...new Set(pool)].filter((x) => x !== right)).slice(0, 3)]);

const makers: ((c: Card) => Question)[] = [
  (c) => ({ prompt: 'Which card is this?', image: cardImage(c), options: choices(c.name, cards.map((x) => x.name)), answer: c.name, note: `${c.numeral} · ${c.name}` }),
  (c) => { const k = shuffle(c.upright.keywords).join(', '); return { prompt: `Upright, it speaks of ${k}. Which card?`, options: choices(c.name, cards.map((x) => x.name)), answer: c.name, note: c.upright.meaning }; },
  (c) => ({ prompt: `Which card is ruled by ${lore[c.id].planetOrSign}?`, options: choices(c.name, cards.map((x) => x.name)), answer: c.name, note: `${c.name}: ${c.ruler}.` }),
  (c) => ({ prompt: `Which card carries the Hebrew letter ${lore[c.id].hebrew.name} (${lore[c.id].hebrew.glyph}), "${lore[c.id].hebrew.meaning}"?`, options: choices(c.name, cards.map((x) => x.name)), answer: c.name, note: `Path ${lore[c.id].path.number} of the Tree of Life: ${lore[c.id].path.from} to ${lore[c.id].path.to}.` }),
  (c) => ({ prompt: `A quiet question: "${mask(c.question, c.name)}" Whose is it?`, options: choices(c.name, cards.map((x) => x.name)), answer: c.name, note: c.upright.meaning }),
  (c) => ({ prompt: `The shadow side: ${mask(lore[c.id].shadow, c.name)} Which card?`, options: choices(c.name, cards.map((x) => x.name)), answer: c.name, note: c.reversed.meaning }),
  (c) => {
    const cb = pick(lore[c.id].combos); const other = byId(cb.with);
    const pool = cards.flatMap((x) => lore[x.id].combos.map((y) => gist(y.text)));
    return { prompt: `${c.name} + ${other.name}: what does the pair suggest?`, options: choices(gist(cb.text), pool), answer: gist(cb.text), note: `${c.name} with ${other.name}: ${cb.text}` };
  },
  (c) => { const s = pick(lore[c.id].symbols); return { prompt: `In the engraving of ${c.name}, "${s.what}" usually stands for…`, options: choices(mask(s.meaning, c.name), cards.flatMap((x) => lore[x.id].symbols.map((y) => mask(y.meaning, x.name)))), answer: mask(s.meaning, c.name), note: `${c.name}: ${s.what}. ${s.meaning}` }; },
];

const suitName = (id: string) => suits.find((s) => s.id === id)!.name;
const minorMakers: (() => Question)[] = [
  () => { const s = pick(suits); return { prompt: `Which suit deals with ${s.domain}?`, options: suits.map((x) => x.name), answer: s.name, note: `${s.name} (${s.element}): ${s.essence}` }; },
  () => { const s = pick(stages.filter((x) => x.rank > 1)); return { prompt: `In a minor card, the number ${s.rank} marks which chapter of the story?`, options: choices(s.phase, stages.map((x) => x.phase)), answer: s.phase, note: `${s.label}: ${s.phase}. ${s.essence}` }; },
  () => { const m = pick(minor.filter((x) => x.rank <= 10)); const st = stages.find((x) => x.rank === m.rank)!; return { prompt: `${suitName(m.suit)} (${suits.find((x) => x.id === m.suit)!.domain}) + ${st.label} (${st.phase}). What does the sum suggest?`, options: choices(m.upright.meaning, minor.map((x) => x.upright.meaning)), answer: m.upright.meaning, note: `${m.name}. ${m.formula}` }; },
  () => { const m = pick(minor); const k = shuffle(m.upright.keywords).join(', '); return { prompt: `Upright, a minor card of ${suitName(m.suit)} speaks of ${k}. Which card?`, options: choices(m.name, minor.filter((x) => x.suit === m.suit).map((x) => x.name)), answer: m.name, note: `${m.name}. ${m.formula}` }; },
  () => { const m = pick(minor.filter((x) => x.rank <= 10)); return { prompt: `Which suit and chapter make ${m.name}?`, options: choices(`${suitName(m.suit)} + ${stages.find((x) => x.rank === m.rank)!.phase}`, minor.filter((x) => x.rank <= 10).map((x) => `${suitName(x.suit)} + ${stages.find((y) => y.rank === x.rank)!.phase}`)), answer: `${suitName(m.suit)} + ${stages.find((x) => x.rank === m.rank)!.phase}`, note: m.formula }; },
];

export type Mode = 'major' | 'minor' | 'both';
function buildRound(mode: Mode = 'major'): Question[] {
  if (mode === 'minor') return Array.from({ length: ROUND }, (_, i) => minorMakers[(i + Math.floor(Math.random() * 3)) % minorMakers.length]());
  if (mode === 'both') return shuffle([...buildRound('major').slice(0, 5), ...buildRound('minor').slice(0, 5)]);
  const deck = shuffle(cards).slice(0, ROUND);
  return deck.map((c, i) => makers[i % 2 === 0 ? Math.floor(Math.random() * makers.length) : (i * 3 + 1) % makers.length](c));
}

export default function Quiz() {
  const [mode, setMode] = useState<Mode>('major');
  const [round, setRound] = useState<Question[]>(() => buildRound());
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [missed, setMissed] = useState<Question[]>([]);
  const best = useMemo(() => Number(localStorage.getItem('arcana-best') ?? 0), [i]);
  const done = i >= round.length;
  const q = round[i];

  const answer = (o: string) => {
    if (chosen) return;
    setChosen(o);
    if (o === q.answer) setScore((s) => s + 1); else setMissed((m) => [...m, q]);
  };
  const next = () => {
    if (i + 1 >= round.length) {
      const s = score;
      if (s > Number(localStorage.getItem('arcana-best') ?? 0)) localStorage.setItem('arcana-best', String(s));
    }
    setChosen(null); setI(i + 1);
  };
  const again = (m: Mode = mode) => { setMode(m); setRound(buildRound(m)); setI(0); setScore(0); setChosen(null); setMissed([]); };

  if (done) {
    const verdict = score >= 9 ? 'The cards know you well.' : score >= 6 ? 'A steady reader.' : score >= 3 ? 'The deck still keeps secrets.' : 'Back to the cards, then.';
    return (
      <section className="quiz" aria-label="Quiz results">
        <p className="caps small">Round complete</p>
        <h2 className="score">{score} / {round.length}</h2>
        <p className="lead">{verdict} <span className="small">Best: {Math.max(best, score)}</span></p>
        {missed.length > 0 && (
          <div className="missed">
            <p className="caps small">To revisit</p>
            <ul>{missed.map((m, k) => <li key={k}><strong>{m.answer.length > 60 ? m.note.split(':')[0] : m.answer}</strong><span>{m.note}</span></li>)}</ul>
          </div>
        )}
        <button className="ghost" onClick={() => again()}>Deal a new round</button>
      </section>
    );
  }

  return (
    <section className="quiz" aria-label="Test yourself">
      {i === 0 && !chosen && (
        <div className="switch center" role="group" aria-label="What to practise">
          {(['major', 'minor', 'both'] as Mode[]).map((m) => <button key={m} className={mode === m ? 'on' : ''} aria-pressed={mode === m} onClick={() => again(m)}>{m === 'major' ? 'Major arcana' : m === 'minor' ? 'Minor arcana' : 'Both'}</button>)}
        </div>
      )}
      <p className="caps small">Question {i + 1} of {round.length} · Score {score}</p>
      <div className="qbar" aria-hidden="true"><span style={{ width: `${(i / round.length) * 100}%` }} /></div>
      {q.image && <img className="qimg" src={q.image} alt="A tarot card, name hidden" />}
      <h2 className="qprompt">{q.prompt}</h2>
      <ul className="opts" role="list">
        {q.options.map((o) => {
          const state = chosen ? (o === q.answer ? 'right' : o === chosen ? 'wrong' : 'dim') : '';
          return <li key={o}><button className={`opt ${state}`} disabled={!!chosen} onClick={() => answer(o)}>{o}</button></li>;
        })}
      </ul>
      <div className="feedback" aria-live="polite">
        {chosen && <><p className="note">{chosen === q.answer ? 'Yes. ' : 'Not quite. '}{q.note}</p><button className="ghost" onClick={next}>{i + 1 >= round.length ? 'See result' : 'Next'}</button></>}
      </div>
    </section>
  );
}
