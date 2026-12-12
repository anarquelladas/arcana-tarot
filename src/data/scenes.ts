import type { SuitId } from './minor';

/** What each element is like, in one line. */
export const elements: Record<SuitId, { name: string; line: string; mark: 'fire' | 'water' | 'air' | 'earth' }> = {
  wands: { name: 'Fire', mark: 'fire', line: 'It consumes to give light. Quick, hungry and brave: it moves things, and it needs feeding.' },
  cups: { name: 'Water', mark: 'water', line: 'It takes the shape of whatever holds it. Deep, receptive and tidal: it feels before it understands.' },
  swords: { name: 'Air', mark: 'air', line: 'It is invisible and everywhere. Sharp, quick and restless: it carries words and cuts through fog.' },
  pentacles: { name: 'Earth', mark: 'earth', line: 'It holds still so that things can grow. Slow, solid and patient: it keeps what you build.' },
};

/** The scene printed on each card (Rider-Waite-Smith), told as an action. Keyed by suit then rank 1..14. */
export const scenes: Record<SuitId, string[]> = {
  wands: [
    'A hand reaches out of a cloud holding a wand that is already sprouting leaves, above a green land.',
    'A man stands on his castle wall with a globe in one hand and a wand in the other, another wand fixed beside him, looking out to sea.',
    'A man stands on a cliff with his back to us, three wands planted around him, watching his ships sail out.',
    'Four tall wands hold up a garland while people dance and wave in front of a castle.',
    'Five young men swing staves at each other in a tangle: a scuffle where nobody is really winning.',
    'A rider crowned with laurel parades on a horse, a wreath on his wand, the crowd walking at his side.',
    'A man on a hilltop holds off six wands rising from below, defending the high ground alone.',
    'Eight wands fly through the air over a river, all aimed the same way and about to land.',
    'A bandaged man leans on a wand and looks back, eight more wands standing behind him like a fence.',
    'A man staggers under a bundle of ten wands, head down, towards a village still far away.',
    'A young page in a patterned tunic stands in the desert and studies the wand he holds.',
    'A knight in armour charges across the desert on a rearing horse, wand raised.',
    'A queen sits on a throne carved with lions, a sunflower in one hand and a wand in the other, a black cat at her feet.',
    'A king sits on a throne decorated with salamanders and holds a wand that has begun to flower.',
  ],
  cups: [
    'A hand from a cloud offers a cup that overflows with five streams, as a dove drops a wafer into it over a lily pond.',
    'A man and a woman face each other and exchange cups, a winged lion floating above them.',
    'Three women raise their cups together in a dance, surrounded by harvest fruit.',
    'A man sits under a tree with his arms folded, staring at three cups, while a hand from a cloud offers a fourth he has not noticed.',
    'A cloaked figure looks down at three spilled cups, with two still standing behind and a bridge across the river.',
    'In a sunny courtyard a child offers another a cup full of flowers.',
    'A dark figure faces seven cups floating in clouds, each holding a different dream: a castle, jewels, a dragon.',
    'A figure in a red cloak turns his back on eight stacked cups and walks off alone towards the mountains under the moon.',
    'A satisfied man sits with his arms folded in front of a curved shelf of nine cups.',
    'A couple raise their arms under a rainbow of ten cups while their children dance in front of the home.',
    'A page in a flowered tunic stands by the sea, holding a cup from which a little fish pops out.',
    'A knight rides a calm white horse at a slow walk, offering his cup, towards the river.',
    "A queen on a shell-shaped throne at the water's edge gazes into a closed and ornate cup.",
    'A king sits on a throne floating on the open sea, holding a cup and a sceptre, with a fish leaping and a ship passing.',
  ],
  swords: [
    'A hand from a cloud raises a sword crowned with a laurel wreath, over a range of bare mountains.',
    'A blindfolded woman sits on a bench holding two crossed swords, with the sea and a crescent moon behind her.',
    'A heart pierced by three swords, under heavy cloud and falling rain.',
    'A knight lies on a tomb with his hands in prayer, three swords hanging above him and one beneath, a stained glass window beside.',
    'A man smirks as he gathers the swords, while two defeated men walk away under a stormy sky.',
    'A ferryman poles a boat with a hooded woman and a child, six swords standing in it, towards calmer water.',
    'A man tiptoes away from a camp carrying five swords and leaving two behind.',
    'A woman stands bound and blindfolded among eight swords, with water at her feet and a castle in the distance.',
    'A person sits up in bed in the dark with their face in their hands, nine swords on the wall behind.',
    'A man lies face down with ten swords in his back, while dawn breaks over a black sky.',
    'A young page holds a sword high on a windswept hill, clouds racing past.',
    'A knight charges at full gallop through a stormy sky with his sword raised.',
    'A queen sits on a throne among the clouds, raising a sword with one hand and offering the other open.',
    'A king sits on a throne with an upright sword, butterflies carved behind him and clouds beyond.',
  ],
  pentacles: [
    'A hand from a cloud offers a golden pentacle above a garden with an arch of lilies and a path to the mountains.',
    'A man dances while juggling two pentacles tied in an infinity loop, as ships ride the waves behind him.',
    'A craftsman carves a stone arch inside a church while two figures with plans watch his work.',
    'A crowned man hugs a pentacle to his chest, with one on his head and one under each foot, a city behind him.',
    'Two beggars drag themselves through the snow past a stained glass window glowing with five pentacles.',
    'A merchant in red holds a pair of scales and gives coins to two kneeling beggars.',
    'A farmer leans on his hoe and looks at the vine where seven pentacles hang, waiting.',
    'A craftsman sits at a bench hammering pentacles, with six finished and two more to go.',
    'A woman in a rich garden strolls among grapes with a falcon on her hand and nine pentacles around her.',
    'An old man with his dogs sits under an arch while a couple and a child talk, with ten pentacles over them like a tree.',
    'A page stands in a green field, holding up a pentacle and looking at it carefully.',
    'A knight sits on a still black horse in a ploughed field, holding a pentacle and gazing at it.',
    'A queen sits on a throne in a garden of roses, holding a pentacle in her lap with a rabbit at her feet.',
    'A king sits on a throne carved with bulls and vines, with a sceptre and a pentacle, in a castle garden.',
  ],
};

export const cardFile = (suit: SuitId, rank: number) =>
  `/cards/scene/${{ wands: 'w', cups: 'c', swords: 's', pentacles: 'p' }[suit]}${String(rank).padStart(2, '0')}.webp`;

/** Real cutouts (public/suit) per suit and how big each is relative to the base size, so every suit fills the stage alike. */
export const suitObject: Record<SuitId, { file: string; k: number }> = {
  cups: { file: '/suit/cup.webp', k: 1 },
  wands: { file: '/suit/wand.webp', k: 1.3 },
  swords: { file: '/suit/sword.webp', k: 1.2 },
  pentacles: { file: '/suit/coin.webp', k: 0.62 },
};

export interface Piece { x: number; y: number; r: number; s: number }
const p = (x: number, y: number, r: number, s: number): Piece => ({ x, y, r, s });
const arc = (n: number, cy: number, rad: number, s: number): Piece[] =>
  Array.from({ length: n }, (_, i) => { const a = Math.PI * (0.08 + (0.84 * i) / (n - 1)); return p(50 - Math.cos(a) * 42, cy - Math.sin(a) * rad, (0.5 - i / (n - 1)) * 90 * -1, s); });

/** Where the objects go for each number: the gesture of the card as a composition (x, y = centre in %, r = degrees, s = size in %). */
export const layouts: Piece[][] = [
  [p(50, 50, 0, 80)],                                                                         // 1  one, offered
  [p(34, 54, -13, 54), p(66, 54, 13, 54)],                                                     // 2  two lean towards each other
  [p(24, 62, -7, 44), p(50, 40, 0, 44), p(76, 62, 7, 44)],                                     // 3  three raised together
  [p(18, 64, 0, 38), p(38, 64, 0, 38), p(58, 64, 0, 38), p(84, 34, 16, 38)],                    // 4  three at rest, a fourth offered aside
  [p(20, 38, 0, 40), p(42, 38, 0, 40), p(68, 74, 92, 34), p(42, 80, -88, 34), p(84, 56, 78, 34)], // 5  some stand, some fall
  [p(24, 32, 0, 34), p(50, 32, 0, 34), p(76, 32, 0, 34), p(24, 70, 0, 34), p(50, 70, 0, 34), p(76, 70, 0, 34)], // 6  shared in two rows
  [p(18, 30, -6, 30), p(40, 20, 4, 30), p(62, 28, -3, 30), p(82, 34, 7, 30), p(26, 66, 5, 30), p(52, 62, -5, 30), p(76, 68, 4, 30)], // 7  scattered
  [p(17, 32, 0, 30), p(39, 32, 0, 30), p(61, 32, 0, 30), p(83, 32, 0, 30), p(17, 70, 0, 30), p(39, 70, 0, 30), p(61, 70, 0, 30), p(83, 70, 0, 30)], // 8  stacked in order
  arc(9, 82, 52, 28),                                                                           // 9  a full shelf
  arc(10, 86, 66, 26),                                                                          // 10 a rainbow
  [p(50, 52, 9, 62)],                                                                           // Page: held out, small
  [p(50, 52, 38, 74)],                                                                          // Knight: charging
  [p(50, 52, 0, 66)],                                                                           // Queen: steady
  [p(50, 52, 0, 80)],                                                                           // King: tall
];
