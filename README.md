# Arcana · a tarot study companion

A whimsigoth, interactive web app to **learn the Major Arcana**: what each card means upright and reversed, and a spread to practise with.

Part of the [Arcana Sacra](https://arcanasacra.net) portfolio.

## Features

- **Study**: the 22 Major Arcana, each with upright and reversed meanings, keywords, its ruling element/planet and a question to sit with. Keyboard friendly (← → browse, R flips the card, Esc closes).
- **The Fool's journey**: the 22 Major Arcana read as one story. The character is cut out of each card (`scripts/cutouts.cjs`), hangs from strings and walks to the next card while the backdrop melts into it; on the way it becomes the next card's character, and on arrival the card is put back together as it is (← → to walk, tap a dot to jump).
- **Draw**: one-card or Past · Present · Future spreads. Cards are shuffled with Fisher–Yates, flip in 3D, and about two in five come out reversed.
- Responsive, respects `prefers-reduced-motion`, accessible dialog and labelled controls.

## Stack

React 19 · TypeScript (strict) · Vite. No UI library: all CSS is hand-written.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

Deploy: Cloudflare Pages, build command `npm run build`, output directory `dist`.

## Roadmap

- [x] Minor Arcana (56 cards): pick a suit to see its element and a number to see the scene on the card
- [ ] Quiz mode to test yourself
- [ ] Journal of past draws (localStorage)
- [ ] More spreads (Celtic Cross)

## Credits

Card images: *Tarot de Marseille* by Nicolas Conver (1760), reedition files by the Tarot World Project on [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Tarot_de_Marseille_by_Nicolas_Conver) (**CC BY-SA 4.0**, 22 files named `<card> Nicolas Conver Tarot 1760.jpg`). Converted to high-contrast two-ink engravings with `scripts/engrave-cards.cjs` (cropped to the frame, thresholded to solid ink, with synthetic print dirt: rough ink edges and speckle on large paper areas). The engraved cards in `public/cards/` are adaptations and are therefore shared under **CC BY-SA 4.0** as well.
The card meanings use the common (Rider-Waite) names; Justice is VIII and Strength XI, following the Marseille numbering printed on the cards.
Page-frame ornament (whole cartouche, one on each side): Jean-François de Cuvilliés, *Livre d'ornements* and *Livre de cartouches irréguliers* (1738), engravings, **public domain**; corners from plate 20 (*Design for Cartouche*), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Cuvilli%C3%A9s_-_Design_for_Cartouche_-_Google_Art_Project.jpg) (Google Art Project / Cooper Hewitt).
Minor arcana scenes: the 56 *Rider-Waite-Smith* cards (1909, art by Pamela Colman Smith), **public domain**, from Wikimedia Commons (files `Wands01.jpg` … `Pents14.jpg`, category *Rider-Waite-Smith tarot deck*). Converted to the same two-ink engraving with `scripts/engrave-minor.cjs`; the cameo of each card (suit object and gesture, without title or numeral) is cropped with `scripts/crop-scenes.cjs`.
Card meanings and scene descriptions are original text written for this project.
Fonts: Ballet, Cormorant Garamond and Cormorant SC (SIL Open Font License) via Google Fonts.
