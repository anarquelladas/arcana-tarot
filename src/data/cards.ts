export interface Card {
  id: number;
  numeral: string;
  name: string;
  /** correspondence: planet, sign or element */
  ruler: string;
  upright: { keywords: string[]; meaning: string };
  reversed: { keywords: string[]; meaning: string };
  /** how to read it, a question to sit with */
  question: string;
}

/** Texts follow the common (Rider-Waite) naming; the images are the Marseille deck (Conver, 1760). */
const base: Card[] = [
  {
    id: 0, numeral: '0', name: 'The Fool', ruler: 'Air · Uranus',
    upright: { keywords: ['beginnings', 'leap of faith', 'innocence'], meaning: 'A new road opens and you have no map. The Fool steps off the cliff with a light bag and a trusting heart: it is time to begin before you feel ready, and to let curiosity lead.' },
    reversed: { keywords: ['recklessness', 'hesitation', 'naivety'], meaning: 'Either you leap without looking, or you stand at the edge so long that the moment passes. Check your bag: are you carrying too little, or fear that is not yours?' },
    question: 'What would I start if I knew I could not look foolish?',
  },
  {
    id: 1, numeral: 'I', name: 'The Magician', ruler: 'Air · Mercury',
    upright: { keywords: ['will', 'skill', 'manifestation'], meaning: 'Everything you need is already on the table: cup, sword, wand and coin. The Magician is focused intent turned into action. As above, so below; your will shapes what comes next.' },
    reversed: { keywords: ['manipulation', 'untapped talent', 'trickery'], meaning: 'Talent left unused, or used to deceive. Someone (maybe you) is performing a trick instead of doing the work. Scattered energy brings no result.' },
    question: 'Which of my tools am I leaving in the drawer?',
  },
  {
    id: 2, numeral: 'II', name: 'The High Priestess', ruler: 'Water · Moon',
    upright: { keywords: ['intuition', 'mystery', 'the unseen'], meaning: 'She sits between the pillars guarding what cannot be spoken. Be still and listen: the answer is below the surface, in dreams, in your gut, in what remains unsaid.' },
    reversed: { keywords: ['secrets', 'ignored intuition', 'surface noise'], meaning: 'You are drowning out your inner voice, or someone is hiding something. Hidden things want to rise; stop explaining it away.' },
    question: 'What do I already know and refuse to admit?',
  },
  {
    id: 3, numeral: 'III', name: 'The Empress', ruler: 'Earth · Venus',
    upright: { keywords: ['abundance', 'nurture', 'creation'], meaning: 'The garden in full bloom. The Empress is fertility in every sense: art, love, home, the body. Create, tend, and let yourself be pleasured by what you have grown.' },
    reversed: { keywords: ['smothering', 'creative block', 'neglect'], meaning: 'Giving until you are empty, or withholding care from yourself. The garden needs water, and so do you. A creative project may be waiting for rest, not force.' },
    question: 'What in my life needs tending, and what needs to be left to grow wild?',
  },
  {
    id: 4, numeral: 'IV', name: 'The Emperor', ruler: 'Fire · Aries',
    upright: { keywords: ['structure', 'authority', 'stability'], meaning: 'A throne of stone. The Emperor builds order from chaos through boundaries, planning and responsibility. Take charge, set the rules, protect what is yours.' },
    reversed: { keywords: ['rigidity', 'control', 'tyranny'], meaning: 'Structure hardened into a cage. Control used out of fear, or a lack of discipline that lets everything crumble. Authority without care is only noise.' },
    question: 'Where do I need firmer boundaries, and where am I gripping too tightly?',
  },
  {
    id: 5, numeral: 'V', name: 'The Hierophant', ruler: 'Earth · Taurus',
    upright: { keywords: ['tradition', 'teaching', 'ritual'], meaning: 'The keeper of inherited wisdom. Learn from a teacher, a school, a lineage; there is strength in shared rituals and rules that have been tested by time.' },
    reversed: { keywords: ['rebellion', 'dogma', 'own path'], meaning: 'Time to question the rules you were handed. Break with convention, or beware of those who preach what they do not practise. Your own way may be the sacred one.' },
    question: 'Which beliefs are mine, and which did I simply inherit?',
  },
  {
    id: 6, numeral: 'VI', name: 'The Lovers', ruler: 'Air · Gemini',
    upright: { keywords: ['union', 'choice', 'alignment'], meaning: 'A meeting of two halves and a decision made with the whole heart. Love, yes, but also the choice that reflects your deepest values. Honesty is the only way through.' },
    reversed: { keywords: ['disharmony', 'misalignment', 'avoiding choice'], meaning: 'Values and actions pull in different directions. A relationship out of balance, or a decision postponed because every option costs something.' },
    question: 'Does what I choose match what I say I value?',
  },
  {
    id: 7, numeral: 'VII', name: 'The Chariot', ruler: 'Water · Cancer',
    upright: { keywords: ['determination', 'victory', 'drive'], meaning: 'Two sphinxes pull in opposite directions and still the chariot moves, because the driver holds the reins with will alone. Victory through focus and discipline.' },
    reversed: { keywords: ['loss of direction', 'aggression', 'stalling'], meaning: 'The reins are slipping. Either you push forward in anger without a plan, or you are being dragged somewhere you did not choose. Slow down and take back the wheel.' },
    question: 'What are the two forces I am trying to steer, and where am I headed?',
  },
  {
    id: 8, numeral: 'VIII', name: 'Strength', ruler: 'Fire · Leo',
    upright: { keywords: ['courage', 'compassion', 'quiet power'], meaning: 'A woman closes the mouth of a lion with a gentle hand. Real strength is patience, tenderness and self-mastery, not force. Tame your fears by befriending them.' },
    reversed: { keywords: ['self-doubt', 'raw emotion', 'depleted'], meaning: 'The lion has the upper hand: anger, insecurity or exhaustion take control. Be gentle with yourself; you cannot cultivate courage by shaming the beast.' },
    question: 'What would it look like to meet my fear with kindness?',
  },
  {
    id: 9, numeral: 'IX', name: 'The Hermit', ruler: 'Earth · Virgo',
    upright: { keywords: ['solitude', 'inner light', 'search'], meaning: 'A lantern on a snowy peak. Withdraw from the noise to find your own answers; wisdom is gathered alone and then shared. Solitude is a choice here, not a punishment.' },
    reversed: { keywords: ['isolation', 'withdrawal', 'loneliness'], meaning: 'Retreat has turned into hiding. You may be cutting yourself off from people who could help, or refusing to look inward at all. Come down from the mountain.' },
    question: 'What am I looking for in the silence?',
  },
  {
    id: 10, numeral: 'X', name: 'Wheel of Fortune', ruler: 'Fire · Jupiter',
    upright: { keywords: ['cycles', 'fate', 'turning point'], meaning: 'The wheel turns and what was down rises. Luck, change and destiny are in motion. Accept the cycle and use the moment: nothing, good or bad, stays still.' },
    reversed: { keywords: ['bad timing', 'resistance', 'setback'], meaning: 'A run of bad luck, or fighting a change that is already underway. The wheel is not against you; it is simply turning. Hold on to what you can control.' },
    question: 'Which change am I resisting that has already begun?',
  },
  {
    id: 11, numeral: 'XI', name: 'Justice', ruler: 'Air · Libra',
    upright: { keywords: ['truth', 'fairness', 'cause and effect'], meaning: 'Sword raised, scales balanced. Every action has a consequence and the truth will out. Decide with clear eyes and take responsibility for what you have set in motion.' },
    reversed: { keywords: ['injustice', 'dishonesty', 'avoiding accountability'], meaning: 'The scales tip unfairly, or you are not telling the whole truth, to others or yourself. Bias clouds judgment, and consequences are being dodged.' },
    question: 'If I were fully honest, what would the verdict be?',
  },
  {
    id: 12, numeral: 'XII', name: 'The Hanged Man', ruler: 'Water · Neptune',
    upright: { keywords: ['surrender', 'new perspective', 'pause'], meaning: 'Suspended, and strangely at peace. Stop struggling and look at the situation upside down. A sacrifice or a pause now brings insight that action never could.' },
    reversed: { keywords: ['stalling', 'martyrdom', 'resistance'], meaning: 'Waiting that serves no purpose, or a sacrifice nobody asked for. You are stuck because you refuse to let go of one way of seeing things.' },
    question: 'What changes if I look at this from the other side?',
  },
  {
    id: 13, numeral: 'XIII', name: 'Death', ruler: 'Water · Scorpio',
    upright: { keywords: ['endings', 'transformation', 'release'], meaning: 'Rarely a literal death. A door closes so that another can open: a chapter, a role, a skin sheds. Let go with grace; what is born next needs the space.' },
    reversed: { keywords: ['clinging', 'fear of change', 'stagnation'], meaning: 'Holding on to what has already died. Resisting the ending only prolongs the pain. The transformation is coming either way; you can walk or be dragged.' },
    question: 'What am I ready to bury?',
  },
  {
    id: 14, numeral: 'XIV', name: 'Temperance', ruler: 'Fire · Sagittarius',
    upright: { keywords: ['balance', 'patience', 'alchemy'], meaning: 'An angel pours water between two cups, mixing opposites into something new. Moderation, harmony and a slow blend of elements. Trust the process and find the middle path.' },
    reversed: { keywords: ['excess', 'imbalance', 'impatience'], meaning: 'Too much of one thing, too little of another. Rushing the brew, or living at extremes. Return to a rhythm you can sustain.' },
    question: 'What two things in my life need to be blended, not chosen between?',
  },
  {
    id: 15, numeral: 'XV', name: 'The Devil', ruler: 'Earth · Capricorn',
    upright: { keywords: ['attachment', 'shadow', 'temptation'], meaning: 'Two figures in chains that hang loose around their necks. Addiction, obsession and bargains made with ourselves. The bonds are real, but the key is in your hands.' },
    reversed: { keywords: ['release', 'breaking free', 'reclaiming power'], meaning: 'The chains fall. You see the pattern at last and begin to walk out of it. The way is slow, but the first step is the one you are already taking.' },
    question: 'What do I think I cannot live without, and who told me so?',
  },
  {
    id: 16, numeral: 'XVI', name: 'The Tower', ruler: 'Fire · Mars',
    upright: { keywords: ['upheaval', 'revelation', 'collapse'], meaning: 'Lightning strikes the structure built on false foundations. Sudden change, shock and truth breaking through. It hurts, and it frees; what falls was never going to hold.' },
    reversed: { keywords: ['avoided disaster', 'fear of change', 'slow collapse'], meaning: 'The crash is delayed or happening quietly. You may be propping up something that is already cracked. Choose to dismantle it gently before it falls by itself.' },
    question: 'What am I defending that is already falling apart?',
  },
  {
    id: 17, numeral: 'XVII', name: 'The Star', ruler: 'Air · Aquarius',
    upright: { keywords: ['hope', 'renewal', 'serenity'], meaning: 'After the storm, a quiet night and water poured back to the earth. Healing, inspiration and faith that things will be well. Rest here; you are being restored.' },
    reversed: { keywords: ['discouragement', 'disconnection', 'lost faith'], meaning: 'The sky feels empty and hope is hard to find. You are tired, not hopeless. Look for small lights: they are still there.' },
    question: 'What gives me hope, even in small doses?',
  },
  {
    id: 18, numeral: 'XVIII', name: 'The Moon', ruler: 'Water · Pisces',
    upright: { keywords: ['illusion', 'dreams', 'the subconscious'], meaning: 'A path between two towers under a pale light. Things are not as they seem; fears, dreams and instincts blur the road. Walk carefully and trust intuition over certainty.' },
    reversed: { keywords: ['clarity returns', 'confusion', 'repressed fear'], meaning: 'The fog begins to lift, or a buried fear surfaces. What was hidden in the shadows becomes visible, and with it, a sense of direction.' },
    question: 'What am I afraid to see clearly?',
  },
  {
    id: 19, numeral: 'XIX', name: 'The Sun', ruler: 'Fire · Sun',
    upright: { keywords: ['joy', 'vitality', 'success'], meaning: 'A child on a white horse under a blazing sun. Warmth, honesty, confidence and uncomplicated happiness. What was hidden is revealed and it is good.' },
    reversed: { keywords: ['clouded joy', 'overexposure', 'delay'], meaning: 'Happiness is there but cannot be felt; success arrives late or feels hollow. A passing cloud, not an eclipse. Let in what light you can.' },
    question: 'What brings me simple, unguarded joy?',
  },
  {
    id: 20, numeral: 'XX', name: 'Judgement', ruler: 'Fire · Pluto',
    upright: { keywords: ['awakening', 'reckoning', 'calling'], meaning: 'A trumpet sounds and the dead rise. A moment of reckoning and rebirth: you hear a calling and see your past with forgiveness. Rise and answer.' },
    reversed: { keywords: ['self-doubt', 'ignoring the call', 'harsh self-judgement'], meaning: 'You hear the call and cover your ears, or you judge yourself far more harshly than anyone else would. Forgiveness is the next step.' },
    question: 'What is calling me that I keep pretending not to hear?',
  },
  {
    id: 21, numeral: 'XXI', name: 'The World', ruler: 'Earth · Saturn',
    upright: { keywords: ['completion', 'wholeness', 'arrival'], meaning: 'The dancer in the laurel wreath: a cycle is complete and everything finds its place. Fulfilment, travel, integration. Celebrate, then prepare to begin again.' },
    reversed: { keywords: ['unfinished business', 'lack of closure', 'almost there'], meaning: 'The last step is missing. A project, a chapter or a relationship that will not close. Finish what you started, or admit that you are not ready to end.' },
    question: 'What is almost finished, and what is keeping me from the last step?',
  },
];

/** The Marseille deck numbers Justice VIII and Strength XI (the other way round from Rider-Waite): follow the numbers printed on the cards. */
const MARSEILLE_NUMERAL: Record<number, string> = { 8: 'XI', 11: 'VIII' };
export const cards: Card[] = base
  .map((c) => (MARSEILLE_NUMERAL[c.id] ? { ...c, numeral: MARSEILLE_NUMERAL[c.id] } : c))
  .sort((a, b) => numeralValue(a) - numeralValue(b));
function numeralValue(c: Card): number {
  const order: Record<string, number> = { '0': 0, I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12, XIII: 13, XIV: 14, XV: 15, XVI: 16, XVII: 17, XVIII: 18, XIX: 19, XX: 20, XXI: 21 };
  return order[c.numeral];
}

export const cardImage = (c: Card) => `${import.meta.env.BASE_URL}cards/${String(c.id).padStart(2, '0')}.png`;
/** The character cut out of the card (transparent PNG, same size and position as the card). */
export const figImage = (c: Card) => `${import.meta.env.BASE_URL}cards/fig/${String(c.id).padStart(2, '0')}.png`;
/** The card with the character's place left empty. */
export const emptyImage = (c: Card) => `${import.meta.env.BASE_URL}cards/empty/${String(c.id).padStart(2, '0')}.png`;
