# Nibble Nation audit, 2026-12-02

Method: Impeccable critique, dual-agent (A: design review against critique-rubric.md; B: `impeccable detect`
on source and on https://nibble-nation-co.vercel.app/ at 1440×900 and 390×844, plus the browser overlay).
B was cut off by a usage limit after the overlay ran; its saved scans are used below.
Target: the homepage (`src/pages/Home.jsx`), with the shell (App, Navbar, Footer). Mode: Persuade.

## Baseline numbers (live site, before any change)

| | Home | Menu |
|---|---|---|
| Lighthouse mobile: performance | 53 | 44 |
| accessibility / best practices / SEO | 89 / 100 / 100 | 89 / 100 / 100 |
| LCP / TBT / CLS | 5.8 s / 600 ms / 0.008 | 6.1 s / 1,290 ms / 0 |
| Transfer | 546 KiB | 566 KiB |

- Entry JS: 127 kB gzipped (one bundle, all four pages and framer-motion).
- Fonts: 7 families from Google Fonts, render-blocking (~250 KB of woff2 on the homepage).
- Built images: several variants over 200 kB (largest 320 kB). The Menu card renders a plain `<img>` of the
  largest fallback (~200 kB each) instead of a responsive `<picture>`.
- SEO: HashRouter (`/#/menu`), so search engines see one page; no sitemap, robots.txt, canonical or JSON-LD.
  Lighthouse's SEO 100 only checks the homepage's basics.

## Design health (homepage)

| # | Heuristic | Score | Next point |
|---|---|---|---|
| 1 | Visibility of system status | 2 | F7, F30 |
| 2 | Match with the real world | 2 | F12–F16 |
| 3 | User control and freedom | 2 | F5, F7 |
| 4 | Consistency and standards | 2 | F15, F17–F20 |
| 5 | Error prevention | 1 | F1, F2, F13 |
| 6 | Recognition rather than recall | 2 | F3, F25 |
| 7 | Flexibility and efficiency | n/a | one-task marketing page |
| 8 | Aesthetic and minimalist design | 2 | F8–F11, F21–F23 |
| 9 | Error recovery | 2 | F1 |
| 10 | Help and documentation | n/a | contact covers it |
| | **Total** | **15/32 (47%, Poor)** | |

**Specificity:** half authored, half template. The real product photos, cedi prices and "Pent Block A"
are this business's own; the gradient carousel, glass blobs, bubbles, marquee, equal card grids and copy
("blended to perfection", "Taste Everything.") could be any juice bar. WhatsApp, how students actually
order, is invisible on the homepage until the cart has items.

**Detector:** source scan found nothing, a blind spot because every style is inline in JSX. URL scans:
9 contrast failures at 1440 and 8 at 390 (white on orange 2.3–2.9:1, orange text on cream 2.7–4.0:1, the
active nav link 3.9:1), one hero eyebrow chip, one "cream palette" flag (brand colour; treated as a false
positive). It agrees with A on contrast (F28–F31) and the eyebrow (F9).

## Priority issues

1. **[P0] The order flow can dead-end.** Both homepage "Order Now" buttons open an empty cart ("Your cart
   is empty"); the empty cart offers no WhatsApp or call. The Contact form shows "Message Sent!" but sends
   nothing at all.
2. **[P1] Hidden or missing content.** The marquee never appears (its reveal never fires inside a 54 px
   `overflow:hidden` strip); scroll reveals hold text at opacity 0; between 701 and 899 px the hero has no
   photo.
3. **[P1] Accessibility.** The carousel auto-advances every 4.5 s with no pause and ignores reduced motion
   (WCAG 2.2.2); the only H1 changes every 4.5 s; white body text on orange is ~2–2.9:1; the first Tab
   skips the nav (focus is moved on load); the mobile cart button, cart +/− buttons and Menu arrows/dots
   have no accessible names; Menu dots are not keyboard reachable.
4. **[P1] Unverified or wrong claims.** "★★★★★ Student Rating", "2 Campus Locations (coming soon)" and
   "5+ Juice Flavours" (the menu has 4) on About; "₵30 combo" on what are packs of 6 and 7; "Kenkey Puree"
   advertised but not on the menu; "we usually reply within minutes"; an Instagram icon that opens
   instagram.com itself.
5. **[P1/P2] Motion and decoration against the house rules.** Ghost "01–04" numbers, eyebrows, gradient
   backgrounds and glows, tilted pointer parallax, two infinitely bobbing bubbles, 500–800 ms easings, a
   badge that scales from 0, and seven type families.

## All findings

| ID | P | Where | What | Fix |
|---|---|---|---|---|
| F1 | P0 | Home.jsx:590,1150 → App.jsx:158 | Order Now opens an empty cart | Empty cart offers WhatsApp + call + menu; or link to /menu |
| F2 | P1 | Home.jsx:806 | Marquee never visible | Remove its reveal wrapper |
| F3 | P1 | Home, Footer | No WhatsApp link on the page | wa.me link beside Order Now and in the footer |
| F4 | P1 | Home.jsx:638 | No photo at 701–899 px | One breakpoint source |
| F5 | P1 | Home.jsx:280 | Carousel can't be paused, ignores reduced motion | Pause on hover/focus/hidden tab; none under reduced motion; add controls (owner removed them once, so ask) |
| F6 | P1 | Home.jsx:510 | Only heading changes every 4.5 s; section titles are divs | Stable H1; real h2/h3 |
| F7 | P2 | Home.jsx:801 | No slide position | Labelled indicators |
| F8 | P1 | Home.jsx:453 | Ghost 01–04 numbers, not aria-hidden | Delete (at least aria-hide) |
| F9 | P2 | Home.jsx:487 | Eyebrow chip above H1 | Delete (visible copy: owner) |
| F10 | P2 | Home.jsx:948 | "OUR MENU" eyebrow | Delete (visible copy: owner) |
| F11 | P2 | Home.jsx:30–70 | Gradient slide backgrounds | Flat colours (owner: look) |
| F12 | P2 | Home.jsx:115–136 | Gradient card wells | Flat (owner: look) |
| F13 | P1 | Home.jsx:128,135 | Packs labelled "₵30 combo" | "Pack of 7 · ₵30" (owner: copy) |
| F14 | P2 | Home.jsx:116 | "₵10 / ₵20" without sizes | "250 ml ₵10 · 500 ml ₵20" (owner: copy) |
| F15 | P1 | Home.jsx:81 | Kenkey Puree not on the menu | Owner confirms or removes |
| F16 | P2 | Home.jsx:80,85 | Floral Elixir and Sobolo listed as two drinks | One name (owner: copy) |
| F17 | P2 | several | Pent Block A / Pentagon / Pentagon Hostel | One form (owner: copy) |
| F18 | P3 | Footer.jsx:7 | "About Us" vs "About" | One label (owner: copy) |
| F19 | P3 | Home.jsx:28,54 | "250 ml" vs "500ml"; favourite/favorite | One spelling (owner: copy) |
| F20 | P2 | index.html:40 | 6–7 type families | Two families (owner: brand) |
| F21 | P1 | Home.jsx:763 | Infinite tilted bubbles | Delete |
| F22 | P2 | Home.jsx:347 | Pointer tilt / parallax | Remove |
| F23 | P2 | Home.jsx:683 | Blurred glow behind product | Delete |
| F24 | P2 | Home.jsx | Generic copy | Specific facts (owner: copy) |
| F25 | P1 | Home.jsx:1014 | Menu cards look clickable, do nothing | Make each a link to /menu |
| F26 | P1 | App.jsx:474 | Focus moved on first load; Tab skips nav | Move focus only on route changes |
| F27 | P2 | Home.jsx:982 | Duplicate tab stops | Motion on the link itself |
| F28 | P1 | Home.jsx:527 | White text on light orange ~2:1 | Dark text or darker field (owner: look) |
| F29 | P2 | Home.jsx:206 | 12 px 78 % white price labels | Larger, full white |
| F30 | P2 | Home.jsx:1106 | #F07500 text on white ~2.8:1 | Use --orange-deep for text |
| F31 | P2 | index.css:538,590,612 | Footer text 30–45 % white | ≥ 70 % |
| F32 | P1 | Navbar.jsx:107 | Mobile cart button unlabelled | aria-label, type=button |
| F33 | P2 | App.jsx:243 | Cart +/− unnamed, 30 px | Labels, 44 px |
| F34 | P1 | index.css:80; Home.jsx | Reduced motion ignored by JS motion | MotionConfig reducedMotion="user"; stop interval/marquee |
| F35 | P1 | Home.jsx:140; Footer.jsx:24 | Reveals hold text at opacity 0 | Visible by default; entrance only near the screen |
| F36 | P2 | Home.jsx | 500–800 ms easings | ≤ 300 ms, strong ease-out |
| F37 | P2 | Home.jsx:644 | Slide image enters tilted on a spring every 4.5 s | Cross-fade, no rotate |
| F38 | P2 | Navbar.jsx:128,194 | Badge from scale(0) | From .6 + opacity |
| F39 | P3 | Home.jsx:849,1018 | Hover animates shadow/gap, loud lift | Transform/opacity only, small lift |
| F40 | P3 | App.jsx:80,138 | Modal springs from .88; close button spins | .96 at 200 ms; no spin |
| F41 | P2 | Home.jsx:838,1007 | Two equal card grids back to back | Owner: layout |
| F42 | P2 | Home.jsx:88 | Clip-art "why" icons | Real photos (owner: assets) |
| F43 | P1 | Home.jsx:92,63,66 | "100% Natural", "campus favorite" unverified | Owner confirms |
| F44 | P2 | Home.jsx:105 | Delivery coverage/fee unknown | Owner confirms |
| F45 | P2 | Home.jsx:362 | Glass blobs re-animate each slide | Remove glass / animation |
| F46 | P3 | App.jsx:338 | Gradient WhatsApp button | Flat |
| F47 | P2 | App.jsx:400 | Clear Cart has no undo | Confirm or undo |
| F48 | P2 | App.jsx:495 | Cart lost on refresh / return from WhatsApp | Persist to localStorage |
| F49 | P3 | App.jsx:113 | Emoji in the cart heading | Owner: copy |
| F50 | P3 | App.jsx:370 | Unformatted phone number | "024 710 3037" (owner: copy) |
| F51 | P2 | Footer.jsx:16 | Instagram icon opens instagram.com | Hide until a profile exists |
| F52 | P3 | Footer.jsx:12 | Six links to the same page | Anchors per item |
| F53 | P2 | index.html:40 | Render-blocking Google Fonts | Self-host, preload |
| F54 | P3 | Home.jsx:703 | Hero sizes too large | Match the slot |
| F55 | P3 | Home.jsx:1044 | Sheen gradient on cards | Delete |
| F56 | P2 | Home.jsx:658 | Photo small on phones | Larger photo (owner: layout) |
| F57 | P3 | Home.jsx:710 | Emoji fallback on image error | Flat block |
| F58 | P3 | index.css:20 | Weak focus ring on orange | Double ring |
| F59 | P0 | Contact.jsx:83 | Form says "Message Sent!" but sends nothing | Send through WhatsApp |
| F60 | P1 | Menu.jsx:809 | Dots are divs: no keyboard, no names | Buttons with item names |

(F59 and F60 come from reading the other pages while fixing; the critique itself covered the homepage.)

## Questions for the owner

1. Is "Kenkey Puree" sold? Are the About stats (★★★★★, "2 Campus Locations", "5+ flavours") real?
2. Exact opening hours, delivery coverage and fee, real WhatsApp reply time, Instagram handle.
3. Are the seven fonts and the gradients fixed brand elements, or may they be reduced (two families, flat
   colours)?
4. Should the hero keep auto-advancing (it needs a pause control to pass WCAG), or become a still hero?

## After (branches chore/design-skills → perf/images → perf/fonts-budgets → seo/prerender → fix/order-a11y-motion)

Lighthouse mobile, median of 3, both builds served locally with gzip (same machine, same server):

| | Home before → after | Menu before → after |
|---|---|---|
| Performance | 77 → **81** | 67 → **86** |
| Accessibility | 89 → **93** | 89 → **95** |
| Best practices / SEO | 100 / 100 → 100 / 100 | 100 / 100 → 100 / 100 |
| LCP (simulated) | 5.3 s → **4.1 s** | 4.5 s → **3.5 s** |
| FCP (simulated) | 2.1 s → 3.0 s ✗ | 2.1 s → 2.9 s ✗ |
| Speed Index | 4.1 s → **3.0 s** | 3.6 s → **2.9 s** |
| TBT | 53 ms → 60 ms | 682 ms → **72 ms** |
| Observed FCP / LCP (unthrottled) | 660 / 1460 ms → **479 / 479 ms** | 721 / 1554 ms → **554 / 554 ms** |
| Transfer | 547 → 540 KiB | 564 → **423 KiB** |

The simulated FCP is slower: the prerendered HTML now requests the hero image (fetchpriority=high) and
two preloaded fonts before first paint, and Lighthouse's throttling model puts them on the first-paint
path. In the browser, first paint and LCP both came earlier. Removing the font preloads did not change
it. The real remaining weight is 7 font families (~250 KB) and 126 kB of gzipped JS (framer-motion):
both need owner decisions or a larger refactor (LazyMotion).

Fixed: F1–F5, F21–F23, F25–F27, F30–F40 (motion), F48, F53, F54, F58–F60; F6 and F8 partly.
Waiting on the owner: everything in docs/PROPOSED-COPY.md (wording, claims, fonts, gradients).
