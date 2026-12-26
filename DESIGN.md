# Fifty & Five site design

**Idea:** the work comes with a receipt, and the people come first. Results, client lists and prices print on a till receipt; Lucas's own words carry why the work matters.

## Tokens
- Cardinal `#C41E3A`, bone `#FFFEF7`, paper `#F1EFE4`, navy `#101731`, ink `#000`, charcoal `#4D4C4A`, dim `#666`. Small accent text on navy is `#F2808F`.
- Inter for headings and interface, Georgia for body copy, Geist Mono for labels and receipts.
- Page width 1280px. Edge `--rc-pad`, column gap `--rc-gap`, band height `.band`.

## Parts
- `PageHero`: tones cardinal, navy, paper, bone. Layouts split, half, half-left, bleed, center, stack. Neighbouring pages in the menu never share both.
- `Receipt`: the signature. One per page (an extra only when a page also has prices). Every line must already be a published fact.
- `FounderQuote`: Lucas in his own voice. One short line on About and one on Fractional CMO. Plain and dry, never sentimental. Wording changes need his approval.
- His portrait appears twice only: homepage and About.
- `.band`, `.split`, `.rows`, `.doors`, `WorkStrip layout`: lead, trio, duo, wide.

## Motion
The signature: the receipt prints once when it comes into view. Under it, three quiet moves: client photos settle as they arrive, Lucas's line inks in as you scroll, and the door you point at on Ways to Work opens a little. No library, no autoplay, nothing pinned on inner pages. Reduced motion, no script or an older browser gets the finished page.

## Never
- The logo on a cardinal ground (its ampersand is cardinal). The bar stays bone.
- The same client photo on two pages. `scripts/check-image-reuse.mjs` checks this.
- An invented figure, client or quote.
- Arrows glued to links, numbered eyebrows, hours or limited availability claims.
- Dashes as punctuation in new copy.
