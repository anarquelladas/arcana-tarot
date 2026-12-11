export type SuitId = 'wands' | 'cups' | 'swords' | 'pentacles';

export interface Suit {
  id: SuitId;
  name: string;
  /** name in the Marseille deck */
  marseille: string;
  element: string;
  domain: string;
  keywords: string[];
  /** what the suit governs, in a sentence or two */
  essence: string;
}

export interface Stage {
  /** 1..10 */
  rank: number;
  label: string;
  phase: string;
  essence: string;
}

export interface Court {
  id: 'page' | 'knight' | 'queen' | 'king';
  name: string;
  marseille: string;
  role: string;
  essence: string;
}

export interface MinorCard {
  suit: SuitId;
  /** 1..10 pips, 11 page, 12 knight, 13 queen, 14 king */
  rank: number;
  name: string;
  upright: { keywords: string[]; meaning: string };
  reversed: { keywords: string[]; meaning: string };
  /** how the card is deduced: suit + number */
  formula: string;
}

/** Study notes for the minor arcana: read each card as suit x number. Names follow the common (Rider-Waite) naming; Marseille names are given alongside. */
export const suits: Suit[] = [
  {
    id: 'wands', name: 'Wands', marseille: 'Batons', element: 'Fire', domain: 'action, desire, work, creative drive',
    keywords: ['will', 'ambition', 'vitality'],
    essence: 'Wands is the suit of what we want and what we do about it. It burns as fast as it lights: inspiration, effort, and the cost of keeping a flame fed.',
  },
  {
    id: 'cups', name: 'Cups', marseille: 'Coupes', element: 'Water', domain: 'emotion, relationships, intuition',
    keywords: ['feeling', 'bond', 'imagination'],
    essence: 'Cups holds what we feel and who we feel it with. It rules love, grief, dreams and the quiet knowledge that arrives before reasons do.',
  },
  {
    id: 'swords', name: 'Swords', marseille: 'Epees', element: 'Air', domain: 'mind, truth, conflict, words',
    keywords: ['thought', 'clarity', 'cut'],
    essence: 'Swords is the suit of the mind: what we think, say and decide. Its blade cuts both ways, giving clarity and wounds in the same stroke.',
  },
  {
    id: 'pentacles', name: 'Pentacles', marseille: 'Deniers', element: 'Earth', domain: 'money, body, home, craft',
    keywords: ['substance', 'patience', 'craft'],
    essence: 'Pentacles (the coins, or deniers, of the Marseille deck) is the suit of the tangible: work, money, health, house. It measures what endures and what it costs to build.',
  },
];

export const stages: Stage[] = [
  { rank: 1, label: 'Ace', phase: 'seed', essence: 'The pure potential of the suit, offered but not yet shaped.' },
  { rank: 2, label: 'Two', phase: 'choice', essence: 'The seed meets its opposite: a balance, a decision, a first relationship.' },
  { rank: 3, label: 'Three', phase: 'growth', essence: 'Two become something new; the first visible result, and the first need for others.' },
  { rank: 4, label: 'Four', phase: 'stability', essence: 'A structure is built and held. It brings rest, and can harden into stagnation.' },
  { rank: 5, label: 'Five', phase: 'crisis', essence: 'The structure is shaken. Loss, friction and change force something to give.' },
  { rank: 6, label: 'Six', phase: 'help', essence: 'After the shock, a measure of harmony: aid given or received, an exchange restored.' },
  { rank: 7, label: 'Seven', phase: 'doubt', essence: 'A pause to assess. Is this working, and is it worth what it asks?' },
  { rank: 8, label: 'Eight', phase: 'motion', essence: 'Decision turns into movement; skill, speed and commitment of a kind.' },
  { rank: 9, label: 'Nine', phase: 'near the end', essence: 'Nearly complete. A solitary harvest, a last test, the weight of what has been gathered.' },
  { rank: 10, label: 'Ten', phase: 'completion or excess', essence: 'The cycle reaches its limit: fulfilment if it has been balanced, overload if it has not.' },
];

export const courts: Court[] = [
  { id: 'page', name: 'Page', marseille: 'Valet', role: 'student, messenger', essence: 'The suit in its youth: curious, unformed, bringing news or a first lesson.' },
  { id: 'knight', name: 'Knight', marseille: 'Cavalier', role: 'pursuit, movement', essence: 'The suit set in motion: committed to a quest, and prone to its excesses.' },
  { id: 'queen', name: 'Queen', marseille: 'Reyne', role: 'inner mastery', essence: 'The suit understood from within: felt, embodied, held with depth.' },
  { id: 'king', name: 'King', marseille: 'Roy', role: 'outer mastery', essence: 'The suit governed in the world: authority, responsibility, results others can see.' },
];

export const minor: MinorCard[] = [
  // ---------- Wands ----------
  {
    suit: 'wands', rank: 1, name: 'Ace of Wands',
    upright: { keywords: ['spark', 'inspiration', 'desire'], meaning: 'A sudden wish to make or begin something, and the energy to match it. The flame is lit; it still needs a hearth.' },
    reversed: { keywords: ['false start', 'delay', 'fizzle'], meaning: 'The spark comes without fuel, or the idea is stalled by doubt. Wait for a desire you are willing to feed.' },
    formula: 'Wands (action, desire) + Ace (seed) = a raw impulse to create',
  },
  {
    suit: 'wands', rank: 2, name: 'Two of Wands',
    upright: { keywords: ['planning', 'direction', 'ambition'], meaning: 'You hold the world in your hand and must choose where to aim your will. The first decision about what you truly want.' },
    reversed: { keywords: ['fear of leaving', 'poor plan', 'hesitation'], meaning: 'Ambition stays on the battlements because the unknown is frightening. The plan may be vague, or the courage borrowed.' },
    formula: 'Wands (desire) + Two (choice) = choosing which ambition to follow',
  },
  {
    suit: 'wands', rank: 3, name: 'Three of Wands',
    upright: { keywords: ['expansion', 'foresight', 'first results'], meaning: 'The venture is under way and ships are on the horizon. Your effort now reaches beyond you, and you watch for what returns.' },
    reversed: { keywords: ['delays', 'stalled plans', 'short sight'], meaning: 'The ships are late, or you stopped looking past your own harbour. Check what your plan depends on.' },
    formula: 'Wands (work) + Three (growth) = a project bearing its first fruit',
  },
  {
    suit: 'wands', rank: 4, name: 'Four of Wands',
    upright: { keywords: ['celebration', 'home', 'milestone'], meaning: 'A season of work is honoured and shared. A solid place from which a fire can safely burn.' },
    reversed: { keywords: ['unrest at home', 'unfinished', 'unease'], meaning: 'The celebration rings hollow, or the foundations were never finished. Something about where you stand still feels temporary.' },
    formula: 'Wands (action) + Four (stability) = effort rewarded with a place to rest',
  },
  {
    suit: 'wands', rank: 5, name: 'Five of Wands',
    upright: { keywords: ['rivalry', 'friction', 'competing wills'], meaning: 'Many want the same thing and no one yields. The clash is noisy more than deadly, and it tests what you truly stand for.' },
    reversed: { keywords: ['avoided conflict', 'petty strife', 'truce'], meaning: 'The fight goes underground, or ends because everyone is tired. Say the quarrel aloud, or let it go for good.' },
    formula: 'Wands (will) + Five (crisis) = desires colliding',
  },
  {
    suit: 'wands', rank: 6, name: 'Six of Wands',
    upright: { keywords: ['victory', 'recognition', 'pride'], meaning: 'Effort is seen and honoured, and the crowd is on your side. Receive it, and remember who walked beside you.' },
    reversed: { keywords: ['ego', 'fall from favour', 'unacknowledged'], meaning: 'Applause that is withheld, or won too loudly. Pride may be doing the work that confidence should.' },
    formula: 'Wands (work) + Six (help, exchange) = effort returned as recognition',
  },
  {
    suit: 'wands', rank: 7, name: 'Seven of Wands',
    upright: { keywords: ['defence', 'conviction', 'standing ground'], meaning: 'You hold the high ground and others push against it. A matter of defending what you have built, with energy to spare.' },
    reversed: { keywords: ['overwhelm', 'yielding', 'burnout'], meaning: 'Too many fronts, too little strength. Choose which hill is worth defending and set the rest down.' },
    formula: 'Wands (drive) + Seven (doubt, assessment) = defending your position against challenge',
  },
  {
    suit: 'wands', rank: 8, name: 'Eight of Wands',
    upright: { keywords: ['speed', 'messages', 'momentum'], meaning: 'Everything moves at once. Delays clear, news arrives, and action has the wind behind it.' },
    reversed: { keywords: ['scattered', 'delays', 'haste'], meaning: 'Momentum without aim, or a sudden halt. Slow enough to see where all this energy is going.' },
    formula: 'Wands (action) + Eight (motion) = energy in full flight',
  },
  {
    suit: 'wands', rank: 9, name: 'Nine of Wands',
    upright: { keywords: ['resilience', 'last stand', 'wariness'], meaning: 'Bruised but standing, one test from the end. You have learned to guard yourself, and you are nearly there.' },
    reversed: { keywords: ['exhaustion', 'stubbornness', 'defensiveness'], meaning: 'Weariness has become suspicion. Check whether you are still fighting the enemy, or only the habit of fighting.' },
    formula: 'Wands (drive) + Nine (near completion) = persistence at the edge of strength',
  },
  {
    suit: 'wands', rank: 10, name: 'Ten of Wands',
    upright: { keywords: ['burden', 'overwork', 'responsibility'], meaning: 'You have taken on everything, and the load hides the road. Success has become a weight you carry alone.' },
    reversed: { keywords: ['delegating', 'collapse', 'release'], meaning: 'Setting the bundle down, by choice or by breaking. What is truly yours to carry?' },
    formula: 'Wands (work) + Ten (excess) = ambition carried past its limit',
  },
  {
    suit: 'wands', rank: 11, name: 'Page of Wands',
    upright: { keywords: ['enthusiasm', 'exploration', 'new idea'], meaning: 'A restless, curious messenger of creative fire. News of an opportunity, or a beginner willing to try anything once.' },
    reversed: { keywords: ['hot air', 'impatience', 'unfinished'], meaning: 'Plenty of sparks, little follow-through. An idea is loved for its novelty and dropped when it asks for work.' },
    formula: 'Wands (desire) + Page (student, messenger) = a young flame, eager to learn by doing',
  },
  {
    suit: 'wands', rank: 12, name: 'Knight of Wands',
    upright: { keywords: ['passion', 'adventure', 'boldness'], meaning: 'Fire in full gallop: charming, impulsive, magnetic. A pursuit taken up at once and with all the heart.' },
    reversed: { keywords: ['recklessness', 'temper', 'restlessness'], meaning: 'Speed with no destination, or promises that burn out. Beware the person who is always about to leave.' },
    formula: 'Wands (drive) + Knight (pursuit) = desire chased at full speed',
  },
  {
    suit: 'wands', rank: 13, name: 'Queen of Wands',
    upright: { keywords: ['confidence', 'warmth', 'magnetism'], meaning: 'She knows what she wants and is at home in her own fire. Creative power that draws others without forcing them.' },
    reversed: { keywords: ['jealousy', 'insecurity', 'domineering'], meaning: 'The fire turns on others, or on herself. Confidence that needs an audience is not confidence yet.' },
    formula: 'Wands (will) + Queen (inner mastery) = self-assurance felt from within',
  },
  {
    suit: 'wands', rank: 14, name: 'King of Wands',
    upright: { keywords: ['leadership', 'vision', 'enterprise'], meaning: 'A leader who turns desire into direction and inspires others to follow it. Vision with the authority to carry it out.' },
    reversed: { keywords: ['tyranny', 'impulsiveness', 'unrealistic'], meaning: 'Vision hardened into command, or grand plans that run ahead of the people expected to deliver them.' },
    formula: 'Wands (action) + King (outer mastery) = will organised into leadership',
  },

  // ---------- Cups ----------
  {
    suit: 'cups', rank: 1, name: 'Ace of Cups',
    upright: { keywords: ['open heart', 'new feeling', 'overflow'], meaning: 'A chalice offered and filling. Love, compassion or creativity arrives unasked; it only needs a willing vessel.' },
    reversed: { keywords: ['blocked feeling', 'emptiness', 'withholding'], meaning: 'The cup is sealed or spilled. Emotion is held back, or given away until nothing is left for you.' },
    formula: 'Cups (emotion) + Ace (seed) = the first stirring of feeling',
  },
  {
    suit: 'cups', rank: 2, name: 'Two of Cups',
    upright: { keywords: ['union', 'attraction', 'reciprocity'], meaning: 'Two hearts meet and mirror each other. A bond founded on mutual regard, whether love, friendship or partnership.' },
    reversed: { keywords: ['imbalance', 'disconnection', 'mistrust'], meaning: 'The exchange tilts: one gives more than the other, or the two no longer hear each other.' },
    formula: 'Cups (relationship) + Two (choice, duality) = a bond between two',
  },
  {
    suit: 'cups', rank: 3, name: 'Three of Cups',
    upright: { keywords: ['friendship', 'celebration', 'community'], meaning: 'Shared joy among those who know you. Feeling that grows when it is shared, and care found in company.' },
    reversed: { keywords: ['excess', 'gossip', 'exclusion'], meaning: 'The party goes on too long, or the circle closes against someone. Warmth can turn into noise.' },
    formula: 'Cups (emotion) + Three (growth) = feeling multiplied by company',
  },
  {
    suit: 'cups', rank: 4, name: 'Four of Cups',
    upright: { keywords: ['apathy', 'contemplation', 'discontent'], meaning: 'You sit with arms crossed while a new cup is offered. Withdrawal that is either needed rest or numb boredom.' },
    reversed: { keywords: ['re-engagement', 'awakening', 'withdrawal'], meaning: 'You notice the offered cup at last, or retreat deeper into your own shell. Decide which.' },
    formula: 'Cups (emotion) + Four (stability) = feeling gone still, perhaps stale',
  },
  {
    suit: 'cups', rank: 5, name: 'Five of Cups',
    upright: { keywords: ['grief', 'regret', 'what remains'], meaning: 'Three cups spilled, and you look only at them. Mourning is honest; but two cups still stand behind you.' },
    reversed: { keywords: ['acceptance', 'moving on', 'lingering sorrow'], meaning: 'You turn around and see what is left, or stay fixed on the spill. Grief eases when it is allowed to finish.' },
    formula: 'Cups (emotion) + Five (crisis, loss) = sorrow over something lost',
  },
  {
    suit: 'cups', rank: 6, name: 'Six of Cups',
    upright: { keywords: ['nostalgia', 'kindness', 'childhood'], meaning: 'A gift from the past: an old friend, a gentle memory, a simple generosity. Feeling exchanged without calculation.' },
    reversed: { keywords: ['stuck in the past', 'idealising', 'naivety'], meaning: 'The past is gilded or relied on. Remember it truly, then let it be something that was, not something owed.' },
    formula: 'Cups (feeling) + Six (help, exchange) = tenderness given and received',
  },
  {
    suit: 'cups', rank: 7, name: 'Seven of Cups',
    upright: { keywords: ['fantasy', 'temptation', 'many options'], meaning: 'Every cup holds a dream, and not all are real. Wishes crowd the mind; discernment must sort the true from the glittering.' },
    reversed: { keywords: ['clarity', 'choosing', 'disillusion'], meaning: 'The mist thins and one choice stands out. Or the illusion collapses and shows what it was.' },
    formula: 'Cups (imagination) + Seven (doubt) = feeling clouded by too many possibilities',
  },
  {
    suit: 'cups', rank: 8, name: 'Eight of Cups',
    upright: { keywords: ['leaving', 'search for meaning', 'letting go'], meaning: 'You walk away from what is neatly stacked, because it is no longer enough. A quiet departure toward something deeper.' },
    reversed: { keywords: ['fear of leaving', 'drifting', 'staying put'], meaning: 'You stay where you are unfulfilled, or wander without a reason to go. Name what you are looking for.' },
    formula: 'Cups (emotion) + Eight (motion) = turning away from what no longer satisfies',
  },
  {
    suit: 'cups', rank: 9, name: 'Nine of Cups',
    upright: { keywords: ['contentment', 'wish granted', 'satisfaction'], meaning: 'The cups are lined up and the table is yours. A private, earned fulfilment of what the heart asked for.' },
    reversed: { keywords: ['smugness', 'hollow comfort', 'indulgence'], meaning: 'Pleasure that does not nourish, or a wish granted that turns out smaller than it seemed.' },
    formula: 'Cups (feeling) + Nine (solitary harvest) = emotional satisfaction, enjoyed alone',
  },
  {
    suit: 'cups', rank: 10, name: 'Ten of Cups',
    upright: { keywords: ['harmony', 'belonging', 'family'], meaning: 'A home where feeling flows freely. The ideal of lasting love and shared contentment, quietly present.' },
    reversed: { keywords: ['discord', 'broken ideal', 'appearances'], meaning: 'The picture is more perfect than the household. Look for the strain behind the rainbow, and mend what you can.' },
    formula: 'Cups (relationships) + Ten (completion) = emotional fulfilment, or its imitation',
  },
  {
    suit: 'cups', rank: 11, name: 'Page of Cups',
    upright: { keywords: ['sensitivity', 'creative message', 'wonder'], meaning: 'A gentle messenger from the heart: an invitation, a dream, an odd little intuition worth following.' },
    reversed: { keywords: ['moodiness', 'immaturity', 'blocked creativity'], meaning: 'Feelings that are too fragile to be spoken, or daydreams standing in for action.' },
    formula: 'Cups (emotion) + Page (student, messenger) = a young heart receiving its first message',
  },
  {
    suit: 'cups', rank: 12, name: 'Knight of Cups',
    upright: { keywords: ['romance', 'idealism', 'invitation'], meaning: 'The dreamer who rides toward what he loves. An offer of the heart, delivered with grace and perhaps more poetry than plan.' },
    reversed: { keywords: ['moodiness', 'illusion', 'unreliable'], meaning: 'Charm without follow-through, or feelings pursued for their own sake. Promises glimmer and then slip.' },
    formula: 'Cups (feeling) + Knight (pursuit) = the heart as a quest',
  },
  {
    suit: 'cups', rank: 13, name: 'Queen of Cups',
    upright: { keywords: ['empathy', 'intuition', 'depth'], meaning: 'She feels the tide beneath every word and does not drown. Compassion with its own boundaries, and trusted inner sight.' },
    reversed: { keywords: ['over-absorbing', 'dependence', 'emotional fog'], meaning: 'Other people\'s feelings take over her own. Without a shore, empathy becomes confusion.' },
    formula: 'Cups (intuition) + Queen (inner mastery) = deep emotional knowing',
  },
  {
    suit: 'cups', rank: 14, name: 'King of Cups',
    upright: { keywords: ['composure', 'diplomacy', 'emotional balance'], meaning: 'A ruler of the sea who is not ruled by it. Feeling is acknowledged and held steady for others to rely on.' },
    reversed: { keywords: ['suppression', 'manipulation', 'volatility'], meaning: 'Calm that is a mask, with the tide beneath it unspoken. Feelings denied find sideways ways to surface.' },
    formula: 'Cups (emotion) + King (outer mastery) = feeling governed with care',
  },

  // ---------- Swords ----------
  {
    suit: 'swords', rank: 1, name: 'Ace of Swords',
    upright: { keywords: ['clarity', 'truth', 'breakthrough'], meaning: 'A clean idea cuts through the fog. The mind sees the matter plainly, and with that sight comes the duty to act on it.' },
    reversed: { keywords: ['confusion', 'harsh words', 'clouded judgement'], meaning: 'The blade is dull, or used carelessly. Truth withheld, or spoken so sharply that it only wounds.' },
    formula: 'Swords (mind, truth) + Ace (seed) = a single clear thought',
  },
  {
    suit: 'swords', rank: 2, name: 'Two of Swords',
    upright: { keywords: ['stalemate', 'avoidance', 'difficult choice'], meaning: 'Blindfolded, with blades crossed over the heart. A decision postponed because both sides cost something.' },
    reversed: { keywords: ['indecision lifted', 'information overload', 'forced choice'], meaning: 'The blindfold slips and the matter must be faced, or too much input leaves you more stuck than before.' },
    formula: 'Swords (mind) + Two (choice, duality) = a decision held in balance and avoided',
  },
  {
    suit: 'swords', rank: 3, name: 'Three of Swords',
    upright: { keywords: ['heartbreak', 'painful truth', 'sorrow'], meaning: 'A truth that pierces the heart. The pain is clean and real, and it clarifies what was only suspected.' },
    reversed: { keywords: ['recovery', 'forgiveness', 'holding on to hurt'], meaning: 'The wound begins to close, or is reopened each time you tell it. Healing asks you to stop turning the blade.' },
    formula: 'Swords (words, truth) + Three (growth) = a truth that cuts and clarifies',
  },
  {
    suit: 'swords', rank: 4, name: 'Four of Swords',
    upright: { keywords: ['rest', 'recovery', 'retreat'], meaning: 'The mind lays its blades down. A necessary pause, in stillness and silence, before the next battle.' },
    reversed: { keywords: ['restlessness', 'burnout', 'refusing rest'], meaning: 'You cannot stop thinking, or you stopped too late. Rest delayed returns as exhaustion.' },
    formula: 'Swords (mind) + Four (stability, rest) = the thinking mind at rest',
  },
  {
    suit: 'swords', rank: 5, name: 'Five of Swords',
    upright: { keywords: ['hollow victory', 'conflict', 'dishonour'], meaning: 'A quarrel won at a cost. The field is yours, and so is the silence of those who walked away.' },
    reversed: { keywords: ['reconciliation', 'lingering resentment', 'regret'], meaning: 'The fight is over but the aftertaste is not. Consider an apology, or whether the argument was worth winning.' },
    formula: 'Swords (mind, conflict) + Five (crisis) = a quarrel won at a cost',
  },
  {
    suit: 'swords', rank: 6, name: 'Six of Swords',
    upright: { keywords: ['transition', 'leaving troubled water', 'calmer shore'], meaning: 'A slow crossing toward quieter water. You take your sorrows with you, but the journey itself brings relief.' },
    reversed: { keywords: ['resistance', 'stuck', 'unresolved baggage'], meaning: 'The boat will not cast off, or you carry the old trouble to the new shore. Some things must be left behind.' },
    formula: 'Swords (mind) + Six (help, harmony) = a thoughtful withdrawal toward peace',
  },
  {
    suit: 'swords', rank: 7, name: 'Seven of Swords',
    upright: { keywords: ['stealth', 'strategy', 'evasion'], meaning: 'A quiet departure with a few swords left behind. Cleverness and secrecy, used to avoid a direct reckoning.' },
    reversed: { keywords: ['confession', 'discovery', 'conscience'], meaning: 'The trick is found out, or you decide to come clean. What was carried in secret is set down.' },
    formula: 'Swords (mind) + Seven (doubt, assessment) = calculation, and the temptation of deceit',
  },
  {
    suit: 'swords', rank: 8, name: 'Eight of Swords',
    upright: { keywords: ['self-limitation', 'feeling trapped', 'fear'], meaning: 'Bound and blindfolded, though the ring of swords has gaps. The prison is made of belief more than of walls.' },
    reversed: { keywords: ['release', 'new perspective', 'self-freed'], meaning: 'The bindings loosen and the blindfold lifts. You see that the way out was open all along.' },
    formula: 'Swords (thought) + Eight (motion, mastery) = thoughts that fence in movement',
  },
  {
    suit: 'swords', rank: 9, name: 'Nine of Swords',
    upright: { keywords: ['anxiety', 'sleeplessness', 'dread'], meaning: 'Awake at night, the mind turns worry into a wall of blades. The fear is usually larger than the fact.' },
    reversed: { keywords: ['reaching out', 'release', 'facing it'], meaning: 'The worry is named aloud and loses some power. Or it hardens into a silence that no one reaches.' },
    formula: 'Swords (mind) + Nine (solitary, near the end) = thought alone with its fears at night',
  },
  {
    suit: 'swords', rank: 10, name: 'Ten of Swords',
    upright: { keywords: ['painful ending', 'rock bottom', 'finality'], meaning: 'The worst has happened, and so it can end. The dawn on the horizon is the only direction left.' },
    reversed: { keywords: ['recovery', 'refusing to let go', 'slow dawn'], meaning: 'You rise, slowly, or keep reliving the wound. The ending is over once you stop reopening it.' },
    formula: 'Swords (conflict) + Ten (completion, excess) = the mind\'s battle ended in ruin, and relief',
  },
  {
    suit: 'swords', rank: 11, name: 'Page of Swords',
    upright: { keywords: ['curiosity', 'vigilance', 'new ideas'], meaning: 'A sharp young mind that asks questions and watches the horizon. Information, or a lesson in speaking plainly.' },
    reversed: { keywords: ['gossip', 'sharp tongue', 'haste'], meaning: 'Words flung before they are weighed. Knowledge used to show off rather than to understand.' },
    formula: 'Swords (words, mind) + Page (student, messenger) = a quick mind learning how to use its blade',
  },
  {
    suit: 'swords', rank: 12, name: 'Knight of Swords',
    upright: { keywords: ['ambition', 'decisiveness', 'directness'], meaning: 'Thought turned into a charge. Bright, direct and fast, he will have the answer, whether or not the others are ready.' },
    reversed: { keywords: ['aggression', 'tactlessness', 'impulsiveness'], meaning: 'Arguments won by volume, and conclusions reached before the facts arrive. Speed with no care for the wounded.' },
    formula: 'Swords (mind) + Knight (pursuit) = an idea pursued without hesitation',
  },
  {
    suit: 'swords', rank: 13, name: 'Queen of Swords',
    upright: { keywords: ['clear sight', 'honesty', 'independence'], meaning: 'She has learned from grief and speaks without pretence. Discernment that is exact, fair and unsentimental.' },
    reversed: { keywords: ['bitterness', 'coldness', 'cruelty'], meaning: 'Old pain sharpened into a weapon. Honesty that has forgotten mercy is only a better-armed grievance.' },
    formula: 'Swords (truth) + Queen (inner mastery) = clarity earned through experience',
  },
  {
    suit: 'swords', rank: 14, name: 'King of Swords',
    upright: { keywords: ['authority', 'logic', 'integrity'], meaning: 'A mind that governs by principle and weighs evidence. Words as law, applied with fairness and restraint.' },
    reversed: { keywords: ['abuse of power', 'cold judgement', 'manipulation'], meaning: 'Reason without compassion, or authority used to silence. The letter of the law without its spirit.' },
    formula: 'Swords (mind, words) + King (outer mastery) = intellect exercised as authority',
  },

  // ---------- Pentacles ----------
  {
    suit: 'pentacles', rank: 1, name: 'Ace of Pentacles',
    upright: { keywords: ['opportunity', 'prosperity', 'foundation'], meaning: 'A coin offered in an open hand: a job, a fresh start, a practical chance. A real seed, if it is planted.' },
    reversed: { keywords: ['missed chance', 'poor planning', 'scarcity'], meaning: 'The offer is refused or bungled, or the ground is not ready. Look at what you are being asked to invest.' },
    formula: 'Pentacles (money, body, home) + Ace (seed) = a tangible opportunity',
  },
  {
    suit: 'pentacles', rank: 2, name: 'Two of Pentacles',
    upright: { keywords: ['balance', 'adaptability', 'juggling'], meaning: 'Two demands, one pair of hands. Keeping resources moving takes rhythm and good humour, not rigidity.' },
    reversed: { keywords: ['overwhelm', 'disorganisation', 'dropped coins'], meaning: 'One thing too many, and something falls. Time, money or energy has been spread past its limit.' },
    formula: 'Pentacles (resources) + Two (choice, duality) = managing two demands at once',
  },
  {
    suit: 'pentacles', rank: 3, name: 'Three of Pentacles',
    upright: { keywords: ['craft', 'collaboration', 'skill'], meaning: 'A work well made, with others who know their part. Competence recognised and a shared standard met.' },
    reversed: { keywords: ['poor teamwork', 'shoddy work', 'mediocrity'], meaning: 'Everyone does their own thing, or no one checks the plans. The result shows the shortcut.' },
    formula: 'Pentacles (craft) + Three (growth) = a skill built into a first result',
  },
  {
    suit: 'pentacles', rank: 4, name: 'Four of Pentacles',
    upright: { keywords: ['security', 'holding on', 'control'], meaning: 'The coins are held close: prudence, savings, boundaries. Safe, and perhaps a little tight around the heart.' },
    reversed: { keywords: ['greed', 'letting go', 'insecurity'], meaning: 'Clutching too hard, or finally loosening the grip. Security is not the same as possession.' },
    formula: 'Pentacles (money, home) + Four (stability) = resources guarded and secured',
  },
  {
    suit: 'pentacles', rank: 5, name: 'Five of Pentacles',
    upright: { keywords: ['hardship', 'isolation', 'need'], meaning: 'Out in the snow, passing the lit window. Material or bodily difficulty, and the temptation not to knock.' },
    reversed: { keywords: ['recovery', 'help found', 'lingering want'], meaning: 'The door opens, or you finally ask. Or the hardship persists because pride kept you outside.' },
    formula: 'Pentacles (money, body) + Five (crisis, loss) = material hardship and exclusion',
  },
  {
    suit: 'pentacles', rank: 6, name: 'Six of Pentacles',
    upright: { keywords: ['generosity', 'fair exchange', 'support'], meaning: 'The scales are weighed and the coins shared. Help given or received, with dignity on both sides.' },
    reversed: { keywords: ['strings attached', 'debt', 'unequal exchange'], meaning: 'Gifts that bind, or charity as power. Ask who gains from the giving.' },
    formula: 'Pentacles (resources) + Six (help, exchange) = wealth moving between hands',
  },
  {
    suit: 'pentacles', rank: 7, name: 'Seven of Pentacles',
    upright: { keywords: ['patience', 'assessment', 'long-term effort'], meaning: 'The garden has been tended; now you look at what has grown. Time to ask whether the harvest justifies more labour.' },
    reversed: { keywords: ['impatience', 'wasted effort', 'poor yield'], meaning: 'Digging up the seed to see if it is growing, or working hard on the wrong plot. Reassess the investment.' },
    formula: 'Pentacles (craft, work) + Seven (doubt, assessment) = reviewing the yield of long effort',
  },
  {
    suit: 'pentacles', rank: 8, name: 'Eight of Pentacles',
    upright: { keywords: ['diligence', 'apprenticeship', 'mastery'], meaning: 'One coin at a time, carved with care. Skill grows through repetition, and satisfaction lies in the work itself.' },
    reversed: { keywords: ['perfectionism', 'drudgery', 'cutting corners'], meaning: 'Polishing for fear of finishing, or working without caring. Craft needs attention, not only hours.' },
    formula: 'Pentacles (craft) + Eight (motion, mastery) = skill built through steady labour',
  },
  {
    suit: 'pentacles', rank: 9, name: 'Nine of Pentacles',
    upright: { keywords: ['self-sufficiency', 'refinement', 'comfort'], meaning: 'A garden of your own making, enjoyed in quiet. Independence earned by discipline, and a life that fits.' },
    reversed: { keywords: ['dependence', 'overspending', 'superficial comfort'], meaning: 'Comfort that depends on someone else\'s purse, or on appearances. The fine house may hide an empty room.' },
    formula: 'Pentacles (home, money) + Nine (solitary harvest) = comfort won through your own effort',
  },
  {
    suit: 'pentacles', rank: 10, name: 'Ten of Pentacles',
    upright: { keywords: ['legacy', 'family', 'lasting wealth'], meaning: 'What is built to outlive its builder: home, tradition, inheritance. Stability that is shared across generations.' },
    reversed: { keywords: ['fragile inheritance', 'family disputes', 'loss of security'], meaning: 'The foundations are shakier than they look, or money has soured the household. Check what is truly being passed on.' },
    formula: 'Pentacles (home, money) + Ten (completion, excess) = material security extended into legacy',
  },
  {
    suit: 'pentacles', rank: 11, name: 'Page of Pentacles',
    upright: { keywords: ['study', 'diligence', 'new venture'], meaning: 'A careful beginner turning a coin in the light. A chance to learn a trade, or a goal that rewards slow, honest steps.' },
    reversed: { keywords: ['procrastination', 'lack of focus', 'impractical'], meaning: 'Plans admired but never started. Interest that has not become practice.' },
    formula: 'Pentacles (craft) + Page (student, messenger) = an apprentice with a practical plan',
  },
  {
    suit: 'pentacles', rank: 12, name: 'Knight of Pentacles',
    upright: { keywords: ['reliability', 'thoroughness', 'persistence'], meaning: 'The slowest rider, and the one who arrives. Steady work, patiently pursued, with no use for shortcuts.' },
    reversed: { keywords: ['stagnation', 'stubbornness', 'boredom'], meaning: 'Routine hardens into rut. Caution that never takes a risk becomes a refusal to move.' },
    formula: 'Pentacles (work) + Knight (pursuit) = a goal pursued steadily and without haste',
  },
  {
    suit: 'pentacles', rank: 13, name: 'Queen of Pentacles',
    upright: { keywords: ['nurture', 'practicality', 'abundance'], meaning: 'A hearth that feeds and a mind that counts the cost. Comfort made with her own hands, and generosity from enough.' },
    reversed: { keywords: ['self-neglect', 'overwork', 'smothering'], meaning: 'Caring for everything except herself, or tending so closely that nothing can grow freely.' },
    formula: 'Pentacles (body, home) + Queen (inner mastery) = the art of making a place that sustains',
  },
  {
    suit: 'pentacles', rank: 14, name: 'King of Pentacles',
    upright: { keywords: ['security', 'enterprise', 'stewardship'], meaning: 'A builder who has made wealth tangible and holds it in trust. Sound judgement, with success that others can lean on.' },
    reversed: { keywords: ['greed', 'rigidity', 'materialism'], meaning: 'Value measured only by price, or a fortune held so tightly that it cannot serve anyone.' },
    formula: 'Pentacles (money, craft) + King (outer mastery) = material resources governed with authority',
  },
];
