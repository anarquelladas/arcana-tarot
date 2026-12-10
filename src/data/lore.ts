export interface Lore {
  id: number;
  element: string;
  planetOrSign: string;
  hebrew: { name: string; glyph: string; meaning: string };
  path: { number: number; from: string; to: string };
  symbols: { what: string; meaning: string }[];
  shadow: string;
  combos: { with: number; text: string }[];
}

/** Study notes. Correspondences follow the Golden Dawn system; symbols describe the Marseille engraving (Conver, 1760). */
export const lore: Record<number, Lore> = {
  0: {
    id: 0, element: 'Air', planetOrSign: 'Air',
    hebrew: { name: 'Aleph', glyph: 'א', meaning: 'ox' },
    path: { number: 11, from: 'Kether', to: 'Chokmah' },
    symbols: [
      { what: 'The bundle on a stick', meaning: 'Everything he carries is what he has learned so far: light luggage, unfinished knowledge.' },
      { what: 'The animal at his heels', meaning: 'Instinct, conscience or the past tugging at him. It bites, and he walks on regardless.' },
      { what: 'Torn, mismatched clothes', meaning: 'Status, habit and propriety already worn through. He belongs to no rank.' },
    ],
    shadow: 'The Fool can be a refusal to count the cost. Freedom without attention turns into drifting, and someone else usually pays for the fall.',
    combos: [
      { with: 16, text: 'The Fool and the Tower: a leap that was not chosen. The ground gives way, and only a light heart makes the fall survivable.' },
      { with: 21, text: 'The Fool and the World: the end of one journey is the beginning of the next. The circle closes, the road continues.' },
    ],
  },
  1: {
    id: 1, element: 'Air', planetOrSign: 'Mercury',
    hebrew: { name: 'Beth', glyph: 'ב', meaning: 'house' },
    path: { number: 12, from: 'Kether', to: 'Binah' },
    symbols: [
      { what: 'The table with scattered objects', meaning: 'Coins, cups, knives and dice: raw possibility, not yet arranged. The craft lies in the choosing.' },
      { what: 'The wide hat in the shape of a lying eight', meaning: 'Infinity held above the head; a mind open to more than the trick in hand.' },
      { what: 'The small wand raised in one hand', meaning: 'Will directed with precision. One gesture, one intention.' },
    ],
    shadow: 'The street conjurer sells illusions as easily as skill. Charm without honesty is a quiet form of theft, including from oneself.',
    combos: [
      { with: 2, text: 'The Magician and the High Priestess: action and listening. Do not act on the first impulse without first hearing what lies beneath it.' },
      { with: 3, text: 'The Magician and the Empress: skill meeting fertile ground. An idea has the means and the soil to become something real.' },
    ],
  },
  2: {
    id: 2, element: 'Water', planetOrSign: 'Moon',
    hebrew: { name: 'Gimel', glyph: 'ג', meaning: 'camel' },
    path: { number: 13, from: 'Kether', to: 'Tiphareth' },
    symbols: [
      { what: 'The open book on her lap', meaning: 'Knowledge offered but never read aloud. It is yours only if you learn to read in silence.' },
      { what: 'The triple crown', meaning: 'Authority over three realms: body, mind and spirit, or past, present and what is hidden.' },
      { what: 'The veiled, seated posture', meaning: 'Patience and reserve. She does not explain; she waits to be asked the right question.' },
    ],
    shadow: 'Silence can be wisdom or evasion. Secrets kept too long curdle, and withheld truth becomes a wall rather than a veil.',
    combos: [
      { with: 18, text: 'The High Priestess and the Moon: deep waters and uncertain light. Trust dreams, but test what they show you against daylight.' },
      { with: 17, text: 'The High Priestess and the Star: intuition finding its quiet hope. What you sense in the dark begins to find words.' },
    ],
  },
  3: {
    id: 3, element: 'Earth', planetOrSign: 'Venus',
    hebrew: { name: 'Daleth', glyph: 'ד', meaning: 'door' },
    path: { number: 14, from: 'Chokmah', to: 'Binah' },
    symbols: [
      { what: 'The eagle shield', meaning: 'Protection and a high view; fertility guarded by watchfulness.' },
      { what: 'The sceptre topped with a globe', meaning: 'Dominion over the living world, held lightly in one hand.' },
      { what: 'The crowned woman enthroned', meaning: 'Abundance given a seat: creation as a form of rule.' },
    ],
    shadow: 'Nurture can smother. The Empress at her worst feeds so thoroughly that nothing is left to grow on its own, including her.',
    combos: [
      { with: 4, text: 'The Empress and the Emperor: nourishment and structure. Neither works alone; a garden needs both rain and a wall.' },
      { with: 1, text: 'The Empress and the Magician: an idea given a body. Make the thing, tend the thing, then let it out.' },
    ],
  },
  4: {
    id: 4, element: 'Fire', planetOrSign: 'Aries',
    hebrew: { name: 'Heh', glyph: 'ה', meaning: 'window' },
    path: { number: 15, from: 'Chokmah', to: 'Tiphareth' },
    symbols: [
      { what: 'The crossed legs', meaning: 'A figure at ease in command, but also a posture that keeps something closed.' },
      { what: 'The eagle on his shield', meaning: 'Sovereignty and vigilance; the right to rule comes with the duty to see far.' },
      { what: 'The orb-topped sceptre', meaning: 'Authority over the material world: law, land and responsibility.' },
    ],
    shadow: 'Order can become a cage. The Emperor who cannot yield confuses rigidity with strength, and fear with duty.',
    combos: [
      { with: 5, text: 'The Emperor and the Hierophant: law and tradition. Ask whether the rules still serve the people they were built to protect.' },
      { with: 16, text: 'The Emperor and the Tower: a structure that hardened too long. What cannot bend will be broken from outside.' },
    ],
  },
  5: {
    id: 5, element: 'Earth', planetOrSign: 'Taurus',
    hebrew: { name: 'Vav', glyph: 'ו', meaning: 'nail' },
    path: { number: 16, from: 'Chokmah', to: 'Chesed' },
    symbols: [
      { what: 'The two tonsured figures kneeling', meaning: 'Students receiving doctrine. Learning needs humility, and humility can be exploited.' },
      { what: 'The triple cross staff', meaning: 'The reach of teaching across three planes, from the earthly to the divine.' },
      { what: 'The raised hand in blessing', meaning: 'Transmission: a gesture that passes something on from one to another.' },
    ],
    shadow: 'Tradition can be a lantern or a leash. Beware the voice that demands obedience in place of understanding.',
    combos: [
      { with: 6, text: 'The Hierophant and the Lovers: vows and personal choice. Is the commitment you honour one you truly made, or only one you were given?' },
      { with: 9, text: 'The Hierophant and the Hermit: the teacher and the seeker who walks alone. Take what the lineage offers, then test it by your own light.' },
    ],
  },
  6: {
    id: 6, element: 'Air', planetOrSign: 'Gemini',
    hebrew: { name: 'Zayin', glyph: 'ז', meaning: 'sword' },
    path: { number: 17, from: 'Binah', to: 'Tiphareth' },
    symbols: [
      { what: 'The man between two women', meaning: 'The classic crossroads: two paths, two sets of values. Choice is the real subject of the card.' },
      { what: 'Cupid aiming from above', meaning: 'Desire and fate acting from outside our reasoning. The arrow does not ask permission.' },
      { what: 'The sun-like rays overhead', meaning: 'Blessing or judgement from above; the consequences of a choice are never private.' },
    ],
    shadow: 'The Lovers is as much about temptation as union. Divided loyalty, flattery and wanting two incompatible things at once all live here.',
    combos: [
      { with: 15, text: 'The Lovers and the Devil: attachment that has lost its freedom. Ask whether this is devotion or only habit and fear of loss.' },
      { with: 11, text: 'The Lovers and Justice: a choice with a price. Decide with open eyes and accept what follows from it.' },
    ],
  },
  7: {
    id: 7, element: 'Water', planetOrSign: 'Cancer',
    hebrew: { name: 'Cheth', glyph: 'ח', meaning: 'fence' },
    path: { number: 18, from: 'Binah', to: 'Geburah' },
    symbols: [
      { what: 'The two horses', meaning: 'Opposed forces pulling one way only because the driver holds them to a single purpose.' },
      { what: 'The canopy on four posts', meaning: 'A small moving shelter; the self carried through the world, protected but exposed.' },
      { what: 'The crowned driver with no visible reins', meaning: 'Command through intention rather than force. The will is the bridle.' },
    ],
    shadow: 'Victory can be armour for avoidance. The charioteer may be driving hard precisely to avoid looking at where he is going.',
    combos: [
      { with: 8, text: 'The Chariot and Strength: drive tempered by patience. Win by steadiness, not by pushing harder.' },
      { with: 10, text: 'The Chariot and the Wheel: skill meeting chance. Keep your hands on the reins, but know that the road itself turns.' },
    ],
  },
  8: {
    id: 8, element: 'Fire', planetOrSign: 'Leo',
    hebrew: { name: 'Teth', glyph: 'ט', meaning: 'serpent' },
    path: { number: 19, from: 'Chesed', to: 'Geburah' },
    symbols: [
      { what: 'The woman gently opening the lion\'s jaws', meaning: 'Courage that is soft rather than forceful. Instinct is held, not beaten.' },
      { what: 'The wide hat in the shape of a lying eight', meaning: 'Unlimited, quiet patience; the same sign worn by the Magician.' },
      { what: 'The lion, calm beneath her hands', meaning: 'Raw appetite and anger, made companion instead of enemy.' },
    ],
    shadow: 'Self-mastery can turn into suppression. Strength that never lets the lion roar risks a delayed and larger reckoning.',
    combos: [
      { with: 15, text: 'Strength and the Devil: the beast within and the chain around it. Which of your appetites rules you, and which have you befriended?' },
      { with: 13, text: 'Strength and Death: endurance through endings. Do not harden; let what must go leave, with courage rather than force.' },
    ],
  },
  9: {
    id: 9, element: 'Earth', planetOrSign: 'Virgo',
    hebrew: { name: 'Yod', glyph: 'י', meaning: 'hand' },
    path: { number: 20, from: 'Chesed', to: 'Tiphareth' },
    symbols: [
      { what: 'The lantern held out ahead', meaning: 'A small light for the next few steps. Wisdom here is practical, not grand.' },
      { what: 'The staff', meaning: 'Support gained through long walking; experience used as a third leg.' },
      { what: 'The hooded cloak', meaning: 'Withdrawal from the crowd in order to see clearly. Solitude chosen, not imposed.' },
    ],
    shadow: 'Retreat can sour into isolation. The Hermit who never returns with the lantern keeps the light only for himself.',
    combos: [
      { with: 2, text: 'The Hermit and the High Priestess: two ways of knowing in silence. Time alone is not an absence; it is where the answer forms.' },
      { with: 12, text: 'The Hermit and the Hanged Man: withdrawal and pause. A season of stillness that asks you to see from a new angle.' },
    ],
  },
  10: {
    id: 10, element: 'Fire', planetOrSign: 'Jupiter',
    hebrew: { name: 'Kaph', glyph: 'כ', meaning: 'palm of the hand' },
    path: { number: 21, from: 'Chesed', to: 'Netzach' },
    symbols: [
      { what: 'The wheel with a crank', meaning: 'Fortune is turned by something. Cycles of luck, time and consequence.' },
      { what: 'The figures rising and falling', meaning: 'Everyone takes a turn on the way up and on the way down. No position is fixed.' },
      { what: 'The crowned creature at the top', meaning: 'The seat of apparent stability, which is only another moment on the rim.' },
    ],
    shadow: 'Cycles console and deceive alike. Waiting for the wheel to turn can become an excuse for not acting, or for blaming chance.',
    combos: [
      { with: 11, text: 'The Wheel and Justice: luck set against consequence. What turns is chance; what you reap is cause and effect.' },
      { with: 21, text: 'The Wheel and the World: a cycle brought to completion. Notice what you carry out of it, and what you leave on the rim.' },
    ],
  },
  11: {
    id: 11, element: 'Air', planetOrSign: 'Libra',
    hebrew: { name: 'Lamed', glyph: 'ל', meaning: 'ox-goad' },
    path: { number: 22, from: 'Geburah', to: 'Tiphareth' },
    symbols: [
      { what: 'The upright sword', meaning: 'Clear judgement and the power to cut: decisions with consequences.' },
      { what: 'The scales', meaning: 'Weighing evidence and motive fairly. Balance, but also accountability.' },
      { what: 'The crowned figure enthroned and facing forward', meaning: 'Impartiality held in public, with nothing hidden from the gaze.' },
    ],
    shadow: 'The sword has no mercy built in. Rigid fairness can become coldness, and judging others is often easier than judging oneself.',
    combos: [
      { with: 20, text: 'Justice and Judgement: the weighing and the calling. After the truth is told, there is an answer you must live up to.' },
      { with: 12, text: 'Justice and the Hanged Man: a decision suspended. Do not rule before you have seen the matter from the other side.' },
    ],
  },
  12: {
    id: 12, element: 'Water', planetOrSign: 'Water (Neptune)',
    hebrew: { name: 'Mem', glyph: 'מ', meaning: 'water' },
    path: { number: 23, from: 'Geburah', to: 'Hod' },
    symbols: [
      { what: 'The man hung by one foot', meaning: 'Voluntary suspension. The world looks different from upside down, and that is the point.' },
      { what: 'The hands bound behind the back', meaning: 'Giving up the urge to act. Waiting becomes a discipline, not a defeat.' },
      { what: 'The gallows of cut branches', meaning: 'A structure made of what has been pruned; sacrifice as the frame of insight.' },
    ],
    shadow: 'Surrender can mask paralysis. Some pauses are wisdom, and some are simply fear dressed in the language of patience.',
    combos: [
      { with: 13, text: 'The Hanged Man and Death: suspension before transformation. What you let go of while hanging is what Death can then take.' },
      { with: 0, text: 'The Hanged Man and the Fool: the same road seen two ways. One steps out, the other stops and looks; both are learning to trust.' },
    ],
  },
  13: {
    id: 13, element: 'Water', planetOrSign: 'Scorpio',
    hebrew: { name: 'Nun', glyph: 'נ', meaning: 'fish' },
    path: { number: 24, from: 'Tiphareth', to: 'Netzach' },
    symbols: [
      { what: 'The skeleton with a scythe', meaning: 'The harvester who cuts equally through crown and field. Mortality, and the necessary end of things.' },
      { what: 'The severed heads and hands in the ground', meaning: 'What is cut down becomes soil. Even the powerful feed what grows next.' },
      { what: 'The unnamed card', meaning: 'In the Marseille tradition it carries no title: an ending too large for a name.' },
    ],
    shadow: 'Death seldom means a literal end, but it never means nothing. Clinging to what is already dead is its own slow decay.',
    combos: [
      { with: 14, text: 'Death and Temperance: after the ending, the slow blending. Healing is rarely sudden; mix what remains with patience.' },
      { with: 16, text: 'Death and the Tower: two kinds of ending. One comes by cycle, the other by shock. Both clear ground for something honest.' },
    ],
  },
  14: {
    id: 14, element: 'Fire', planetOrSign: 'Sagittarius',
    hebrew: { name: 'Samekh', glyph: 'ס', meaning: 'prop' },
    path: { number: 25, from: 'Tiphareth', to: 'Yesod' },
    symbols: [
      { what: 'The angel pouring between two vessels', meaning: 'Continuous exchange. Two things are blended slowly until a third is made.' },
      { what: 'The unbroken stream of liquid', meaning: 'Flow that is neither spilled nor held back; steadiness as a skill.' },
      { what: 'The wings', meaning: 'A guiding presence that is part care, part higher view. Not alone in the mixing.' },
    ],
    shadow: 'Moderation can become dullness or avoidance. Not every conflict should be diluted; some demand a strong, clear taste.',
    combos: [
      { with: 15, text: 'Temperance and the Devil: balance against excess. Use the one to read the other: where are you over-poured, where are you running dry?' },
      { with: 17, text: 'Temperance and the Star: healing in motion. Quiet care, taken at a patient pace, begins to restore something that was thought lost.' },
    ],
  },
  15: {
    id: 15, element: 'Earth', planetOrSign: 'Capricorn',
    hebrew: { name: 'Ayin', glyph: 'ע', meaning: 'eye' },
    path: { number: 26, from: 'Tiphareth', to: 'Hod' },
    symbols: [
      { what: 'The horned figure with bat wings', meaning: 'Appetite and shadow given a face. What is denied does not disappear; it takes shape.' },
      { what: 'The two small figures tied to the pedestal', meaning: 'Captives with loose cords: bondage that is partly consent, and could be slipped.' },
      { what: 'The torch', meaning: 'Illumination of what is usually kept in the dark: desire, fear and their uses.' },
    ],
    shadow: 'The Devil is the chain you wear and call comfort. Its power lies in how much of it you built yourself.',
    combos: [
      { with: 16, text: 'The Devil and the Tower: the bondage and the breaking. When the false structure falls, freedom feels like loss before it feels like air.' },
      { with: 6, text: 'The Devil and the Lovers: desire in its two forms. One choosing, one compelled. Learn which of the two you are facing.' },
    ],
  },
  16: {
    id: 16, element: 'Fire', planetOrSign: 'Mars',
    hebrew: { name: 'Peh', glyph: 'פ', meaning: 'mouth' },
    path: { number: 27, from: 'Netzach', to: 'Hod' },
    symbols: [
      { what: 'The tower struck by lightning', meaning: 'A structure of pride or illusion destroyed from above in a single moment.' },
      { what: 'The toppling crown', meaning: 'Authority and fixed ideas thrown down. What was held up so high is first to fall.' },
      { what: 'The two figures falling', meaning: 'Everyone inside is affected. The collapse is shared, and the survivors choose what to build next.' },
    ],
    shadow: 'The Tower is not punishment but pressure released. Still, it hurts, and not everything lost deserved to be lost.',
    combos: [
      { with: 17, text: 'The Tower and the Star: after the ruin, the open sky. Hope returns quietly, as a small light over cleared ground.' },
      { with: 0, text: 'The Tower and the Fool: starting again from nothing. Walk out lighter than you came in, and trust the next step.' },
    ],
  },
  17: {
    id: 17, element: 'Air', planetOrSign: 'Aquarius',
    hebrew: { name: 'Tzaddi', glyph: 'צ', meaning: 'fish-hook' },
    path: { number: 28, from: 'Netzach', to: 'Yesod' },
    symbols: [
      { what: 'The naked woman pouring two jugs', meaning: 'Giving freely: one stream to the land, one to the water. Nothing hidden, nothing held back.' },
      { what: 'The large central star with seven around it', meaning: 'Guidance from a distance; a reliable point of orientation.' },
      { what: 'The bird on the tree', meaning: 'A quiet witness; a small sign of life returning after hardship.' },
    ],
    shadow: 'Hope can be a way of looking away. Waiting for a distant light is not the same as walking toward it.',
    combos: [
      { with: 18, text: 'The Star and the Moon: clarity followed by doubt. Hold on to the light you saw when the path becomes unclear.' },
      { with: 19, text: 'The Star and the Sun: hope arriving as daylight. What you cared for in the dark is ready to be seen.' },
    ],
  },
  18: {
    id: 18, element: 'Water', planetOrSign: 'Pisces',
    hebrew: { name: 'Qoph', glyph: 'ק', meaning: 'back of the head' },
    path: { number: 29, from: 'Netzach', to: 'Malkuth' },
    symbols: [
      { what: 'The dog and the wolf howling', meaning: 'The tame and the wild in us, both responding to the same pull. Instinct and domestication, side by side.' },
      { what: 'The crayfish in the pool', meaning: 'Something ancient and hidden rising from the depths into the light.' },
      { what: 'The two towers', meaning: 'The threshold; a path between watched places, passed under uncertain light.' },
    ],
    shadow: 'The Moon feeds on fear and projection. What looks like a monster in the dim light may be a shadow, but the dread is real.',
    combos: [
      { with: 2, text: 'The Moon and the High Priestess: dream and intuition. Keep a record; the pattern shows itself slowly and only to those who listen.' },
      { with: 19, text: 'The Moon and the Sun: night and morning. What confused you in the dark becomes plain when you wait for it to be lit.' },
    ],
  },
  19: {
    id: 19, element: 'Fire', planetOrSign: 'Sun',
    hebrew: { name: 'Resh', glyph: 'ר', meaning: 'head' },
    path: { number: 30, from: 'Hod', to: 'Yesod' },
    symbols: [
      { what: 'The radiant sun with a face', meaning: 'Warmth, vitality and plain truth. Nothing is concealed in full light.' },
      { what: 'The two children beside a wall', meaning: 'Companionship and innocence within protection; joy as a shared thing.' },
      { what: 'The drops falling from the rays', meaning: 'Blessing that reaches the ground; light that gives something back.' },
    ],
    shadow: 'Full light shows everything, including what we hoped to leave unseen. Even joy can be a mask, and not every brightness is warmth.',
    combos: [
      { with: 18, text: 'The Sun and the Moon: the two lights. Learn to trust the sun for facts and the moon for what facts cannot reach.' },
      { with: 20, text: 'The Sun and Judgement: being seen and answering the call. Take the clarity you now have and act on it.' },
    ],
  },
  20: {
    id: 20, element: 'Fire', planetOrSign: 'Fire (Pluto)',
    hebrew: { name: 'Shin', glyph: 'ש', meaning: 'tooth' },
    path: { number: 31, from: 'Hod', to: 'Malkuth' },
    symbols: [
      { what: 'The angel with the trumpet', meaning: 'A call that cannot be ignored: vocation, reckoning, waking.' },
      { what: 'The three figures rising from tombs', meaning: 'Renewal from what seemed finished. A man, a woman and a child: the whole household called.' },
      { what: 'The open graves', meaning: 'The past is not erased but opened. What was buried is brought into view.' },
    ],
    shadow: 'The call is not always kind. Judgement asks you to face what you did and who you have been, with no excuses left.',
    combos: [
      { with: 13, text: 'Judgement and Death: an ending, then the calling. Something must be put to rest before the new self can answer.' },
      { with: 21, text: 'Judgement and the World: awakening and completion. After the reckoning, the work comes to its proper close.' },
    ],
  },
  21: {
    id: 21, element: 'Earth', planetOrSign: 'Saturn',
    hebrew: { name: 'Tav', glyph: 'ת', meaning: 'mark, cross' },
    path: { number: 32, from: 'Yesod', to: 'Malkuth' },
    symbols: [
      { what: 'The dancing figure inside the wreath', meaning: 'Completion in motion. A whole cycle carried with grace, not stillness.' },
      { what: 'The four creatures in the corners', meaning: 'Man, eagle, lion and bull: the four elements and fixed signs, holding the whole in order.' },
      { what: 'The laurel wreath', meaning: 'Earned achievement; a frame that is both crown and boundary.' },
    ],
    shadow: 'Completion has its own sorrow. When the work is done, so is the identity it gave you, and a new question waits behind the applause.',
    combos: [
      { with: 0, text: 'The World and the Fool: the circle closes and opens again. Finish what you can, then take the light bag and go.' },
      { with: 19, text: 'The World and the Sun: success that is shared and visible. Let yourself enjoy what you have actually made.' },
    ],
  },
};
