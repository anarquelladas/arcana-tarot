import { useState } from 'react';
import { suits, stages, courts, minor, type SuitId } from './data/minor';
import { elements, scenes, suitObject, layouts } from './data/scenes';

const MARKS = {
  fire: <path d="M32 10 54 50H10Z" />,
  water: <path d="M10 14h44L32 54Z" />,
  air: <><path d="M32 10 54 50H10Z" /><path d="M19 36h26" /></>,
  earth: <><path d="M10 14h44L32 54Z" /><path d="M19 28h26" /></>,
};

const RANKS = Array.from({ length: 14 }, (_, i) => i + 1);
const rankLabel = (r: number) => (r <= 10 ? String(r) : ['Page', 'Knight', 'Queen', 'King'][r - 11]);

export default function Minor() {
  const [suitId, setSuitId] = useState<SuitId>('cups');
  const [rank, setRank] = useState(5);
  const [rev, setRev] = useState(false);
  const suit = suits.find((s) => s.id === suitId)!;
  const card = minor.find((m) => m.suit === suitId && m.rank === rank)!;
  const side = rev ? card.reversed : card.upright;
  const stage = rank <= 10 ? stages.find((s) => s.rank === rank) : undefined;
  const el = elements[suitId];
  const court = rank > 10 ? courts[rank - 11] : undefined;

  return (
    <section className="minor" aria-label="The minor arcana">
      <p className="lead">Every minor card is a sum: <em>the suit</em> tells you where it happens, <em>the number</em> tells you which chapter of the story you are in. Pick both and read the sum.</p>

      <div className="suitbar" role="group" aria-label="Suit">
        {suits.map((s) => (
          <button key={s.id} className={s.id === suitId ? 'on' : ''} aria-pressed={s.id === suitId} onClick={() => { setSuitId(s.id); setRev(false); }}>
            <span className="caps">{s.name}</span><small>{s.element}</small>
          </button>
        ))}
      </div>
      <div className="element" aria-live="polite">
        <svg viewBox="0 0 64 64" className={`mark ${el.mark}`} aria-hidden="true">{MARKS[el.mark]}</svg>
        <div>
          <p className="el-name"><span className="caps small">Element</span> {el.name}</p>
          <p className="el-line">{el.line}</p>
        </div>
      </div>
      <p className="suitnote"><strong>{suit.name}</strong> · {suit.domain}. {suit.essence}</p>

      <ol className="ranks" aria-label="Number or court card">
        {RANKS.map((r) => (
          <li key={r}><button className={r === rank ? 'on' : ''} aria-pressed={r === rank} aria-label={`${rankLabel(r)} of ${suit.name}`} onClick={() => { setRank(r); setRev(false); }}>{rankLabel(r)}</button></li>
        ))}
      </ol>

      <div className="showcase">
      <figure className="scene">
        <div key={card.name} className={`stage ${rev ? 'rev' : ''}`} role="img" aria-label={`${card.name}${rev ? ' (reversed)' : ''}: ${scenes[suitId][rank - 1]}`}>
          {layouts[rank - 1].map((q, i) => (
            <img key={i} src={suitObject[suitId].file} alt="" style={{ left: q.x + '%', top: q.y + '%', height: q.s * suitObject[suitId].k + '%', transform: `translate(-50%, -50%) rotate(${q.r}deg)` }} />
          ))}
        </div>
        <figcaption><span className="caps small">The gesture</span><br />{scenes[suitId][rank - 1]}</figcaption>
      </figure>
      <article className="sum" aria-live="polite">
        <p className="eq">
          <span className="term"><small className="caps">Suit</small>{suit.name}<em>{suit.domain}</em></span>
          <span className="op" aria-hidden="true">+</span>
          <span className="term"><small className="caps">{stage ? 'Number' : 'Court'}</small>{stage ? stage.label : court!.name}<em>{stage ? stage.phase : court!.role}</em></span>
        </p>
        <h2>{card.name}</h2>
        <div className="switch" role="group" aria-label="Orientation">
          <button className={!rev ? 'on' : ''} onClick={() => setRev(false)} aria-pressed={!rev}>Upright</button>
          <button className={rev ? 'on' : ''} onClick={() => setRev(true)} aria-pressed={rev}>Reversed</button>
        </div>
        <ul className="chips">{side.keywords.map((k) => <li key={k}>{k}</li>)}</ul>
        <p className="meaning">{side.meaning}</p>
        <p className="shadow"><span className="caps small">How the sum works</span><br />{card.formula}</p>
      </article>
      </div>

      <p className="caps small ladder-t">The ten chapters</p>
      <ol className="ladder">
        {stages.map((s) => <li key={s.rank} className={s.rank === rank ? 'on' : ''}><button onClick={() => { setRank(s.rank); setRev(false); }}><b>{s.rank}</b> {s.phase}</button></li>)}
      </ol>
    </section>
  );
}
