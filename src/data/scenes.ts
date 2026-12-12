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
