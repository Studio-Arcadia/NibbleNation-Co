# Wording changes

Applied on branch content/copy-and-look after the owner said "go ahead with fixes" (2026-12-02):
C1–C6, C8–C15, C18–C27, and from F: ghost numbers deleted, flat colours, hero text contrast.
Where a fact was missing the safe option was taken: the claim is removed or neutral (C2, C4, C5, C6).

**Still open (need the owner's facts or decision):** C7 ("100% Natural / No preservatives", kept as is),
C16 (opening hours), C17 (delivery area and fee), Instagram handle, WhatsApp reply time, Kenkey Puree
(removed; add it back to the menu if sold), "2 Campus Locations" (removed; add back when real), and from
F: two or three type families instead of seven, the carousel (keep or a still hero), a full menu list on
/menu, a visible questions section. Eyebrow labels on About and Contact ("Our Story", "Get in touch"…)
were not in the list and are unchanged.

## A. Remove or confirm claims (the site must not invent proof)

| ID | Where | Now | Proposed | Why |
|---|---|---|---|---|
| C1 | About, stats row | "★★★★★ Student Rating" | *(remove the tile)* | No reviews exist to back it. |
| C2 | About, stats row | "2 Campus Locations (coming soon)" | *(remove the tile)*, or keep if a second location is really planned | Unverified. |
| C3 | About, stats row | "5+ Juice Flavours" | "4 drinks" (Pine Fusion, Mango Ecstasy, Pine Mist, Floral Elixir), or the real count | The menu lists 4. |
| C4 | Home marquee; Contact order list | "Kenkey Puree" | *(remove)*, or add it to the menu with a price | Advertised but can't be ordered. **need:** is it sold? |
| C5 | Footer | Instagram icon (opens instagram.com) | *(hide)* until there is a profile | It leads nowhere. **need:** Instagram handle. |
| C6 | Contact, WhatsApp box | "we usually reply within minutes" | keep only if true; otherwise "Tap below to start a chat." | Unverified promise. **need:** real reply time. |
| C7 | Home "why" card | "100% Natural / No preservatives" | keep if true | **need:** confirm. |
| C8 | Home slide 4 | "a true UG campus favorite" / eyebrow "Fan Favourite" | "Comes in a pack of 6." / *(no eyebrow)* | No evidence for "favourite". |

## B. Correct facts and use one name for each thing

| ID | Where | Now | Proposed |
|---|---|---|---|
| C9 | Home menu cards | Spring Rolls "₵30 combo", Samosa "₵30 combo" | "Pack of 7 · ₵30", "Pack of 6 · ₵30" (they are packs; the combo is 4 samosas + Pine Fusion, ₵25) |
| C10 | Home menu cards | "₵10 / ₵20" | "250 ml ₵10 · 500 ml ₵20" |
| C11 | Home marquee | "Floral Elixir" and "Sobolo" as two items | "Floral Elixir (sobolo)" once |
| C12 | Everywhere | "Pent Block A", "Pentagon", "Pentagon Hall", "Pentagon Hostel" | First mention "Pentagon Hostel, Block A"; then "Pentagon" |
| C13 | Footer nav | "About Us" | "About" (as in the top nav) |
| C14 | Prices | "500ml" / "250 ml"; "favorite" / "Favourite" | "500 ml"; British spelling throughout |
| C15 | Cart, Menu, About | "0247103037" | "024 710 3037" |
| C16 | Contact hours | "Daily — Morning until Evening" | the real hours, e.g. "Every day, 7 am – 8 pm". **need:** hours |
| C17 | Home "Campus Delivery" | "we bring it straight to your door at Pentagon" | name the hostels covered and any fee. **need:** area and fee |

## C. Make the order flow say what happens

| ID | Where | Now | Proposed |
|---|---|---|---|
| C18 | Contact form button | "Send Message" | "Send on WhatsApp" (the form now opens WhatsApp with the details filled in) |
| C19 | Contact, after submit | "Message Sent!" / "We'll reach out to you shortly on the number you provided." | "Almost done" / "WhatsApp has opened with your order. Tap Send there and we'll confirm." |
| C20 | Empty cart | "Your cart is empty" / "Browse the menu and add your favourites!" | "Nothing in your order yet" / "Add items from the menu, or just message us on WhatsApp." |
| C21 | Cart heading | "Your Order 🛒" | "Your order" |

## D. Specific instead of impressive (house rule)

| ID | Where | Now | Proposed |
|---|---|---|---|
| C22 | Home slide 1 | "Pineapple and ginger blended to perfection. Fresh, zesty, and naturally energizing, made every morning just for you." | "Pineapple and ginger, pressed every morning at Pentagon." |
| C23 | Home slide 3 | "Ripe mango meets fresh ginger in the most luxurious tropical juice blend. Pure ecstasy in a bottle." | "Ripe mango and ginger, pressed every morning." |
| C24 | Home menu heading | "Our Menu" (eyebrow) + "Taste Everything." | "The menu" (one heading, no eyebrow) |
| C25 | Home hero | eyebrow chips "Fresh Daily", "Crispy Treats", "Tropical Bliss", "Fan Favourite" | *(remove: banned eyebrow; the facts move into the sentence)* |
| C26 | Home hero H1 | changes every 4.5 s (slide name) | a fixed H1, e.g. "Fresh juice and snacks at Pentagon", with the slide name as a smaller title |
| C27 | Footer credit | "Developed by Arcadia" (now a link to co.studioarcadia.dev) | "Website by Arcadia Studio" (the studio's one name) |

## E. New screen-reader text already added (not visible; listed for review)

"Order Now" (mobile cart button), "Remove one {item}", "Add one {item}", "Previous item", "Next item",
and each Menu dot named after its item (e.g. "Samosa").

## F. Look decisions (not wording, but the owner's call)

- Delete the faint "01–04" and "08" numbers (house rule; now hidden from screen readers only).
- Flat colours instead of gradients (hero slides, cards, Menu/About/Contact headers, WhatsApp button).
- Two or three type families instead of seven (e.g. Bebas Neue + DM Sans, Dancing Script for prices).
- White text on light orange is 2–2.9:1. Darken the slide backgrounds behind text or use dark text.
- Let the hero stop auto-advancing, or bring back slide controls with a pause button (WCAG 2.2.2).
- Show the whole menu as a list on /menu (search engines and screen-reader users see only the first
  card today), keeping the cards as the browsing view.
- Add a visible questions section (delivery area, hours, bulk orders); it would also allow FAQPage
  structured data.

## G. On the Arcadia Studio site (other repository, not changed)

- `src/content/projects.ts`, Nibble Nation entry: add a link to the live site
  (https://nibble-nation-co.vercel.app), so the two sites link both ways.
