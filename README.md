# Arcana · a tarot study companion

A whimsigoth, interactive web app to **learn the Major Arcana**: what each card means upright and reversed, and a spread to practise with.

Part of the [Arcana Sacra](https://arcanasacra.net) portfolio.

## Features

- **Study**: the 22 Major Arcana, each with upright and reversed meanings, keywords, its ruling element/planet and a question to sit with. Keyboard friendly (← → browse, R flips the card, Esc closes).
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

- [ ] Minor Arcana (56 cards)
- [ ] Quiz mode to test yourself
- [ ] Journal of past draws (localStorage)
- [ ] More spreads (Celtic Cross)

## Credits

Card images: *Tarot de Marseille* by Nicolas Conver (1760), reedition files by the Tarot World Project on [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Tarot_de_Marseille_by_Nicolas_Conver) (**CC BY-SA 4.0**, 22 files named `<card> Nicolas Conver Tarot 1760.jpg`). Converted to high-contrast two-ink engravings with `scripts/engrave-cards.mjs` (cropped to the frame, thresholded and halftoned). The engraved cards in `public/cards/` are adaptations and are therefore shared under **CC BY-SA 4.0** as well.
The card meanings use the common (Rider-Waite) names; Justice is VIII and Strength XI, following the Marseille numbering printed on the cards.
Corner ornament: *Lace Pattern (USA), 1901-10* (CH 18482031), Cooper Hewitt, Smithsonian Design Museum, **public domain**, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lace_Pattern_(USA),_1901%E2%80%9310_(CH_18482031).jpg).
Card meanings are original text written for this project.
Fonts: Ballet, Cormorant Garamond and Cormorant SC (SIL Open Font License) via Google Fonts.
