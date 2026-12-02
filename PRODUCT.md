# Product

<!-- impeccable:product-schema 1 -->

> Written by Claude from the repository on 2026-12-02 while the owner was away. Lines marked
> **(inferred)** come from the site's current copy and code, not from an interview; confirm or
> correct them. Lines marked **OPEN** are facts nobody has given yet; the site must not show them.

## Platform

web

## Users
University of Ghana (Legon) students, mostly in and around Pentagon Hostel, on a phone, deciding
what to drink or snack on today and wanting to order it in a few taps (usually on WhatsApp). **(inferred)**

Secondary: people ordering for small events (bulk or catering orders). **(inferred from the About story)**

## Product Purpose
The website of Nibble Nation, a student-run juice and snack business at Pentagon Hostel, Block A,
University of Ghana. It shows the menu with prices and turns a visit into an order: build an order
on the site and send it on WhatsApp, or call. Success is an order message received. **(inferred)**

## Positioning
Made by two students on campus, fresh each morning, and delivered to your hostel door at Pentagon.
A campus vendor that is on WhatsApp and Snapchat, prices in cedis, and sells Ghanaian drinks
(sobolo) beside its own blends. **(inferred: the owner should confirm what rivals can't claim)**

## Operating Context
- Four pages: Home, About, Menu, Contact.
- Ordering: "Add to Order" on the Menu builds a cart; "Order via WhatsApp" sends the cart as a
  pre-filled message to +233 24 710 3037. Calling 024 710 3037 also works.
- Snapchat: ella.xion and joihr2020.
- Location: Pentagon Hostel, Block A, University of Ghana, Legon.
- Hours on the site today: "Daily — Morning until Evening". **OPEN: exact opening hours.**
- Delivery: "straight to your door at Pentagon". **OPEN: which hostels are covered, and any fee.**

## Capabilities and Constraints
- React 19 + Vite + framer-motion, inline styles plus `src/index.css`. Deployed by Vercel from
  `main` (nibble-nation-co.vercel.app). No new dependencies without asking.
- Menu and prices (as on the site, 2026-12):
  - Juices, 250 ml ₵10 / 500 ml ₵20: Pine Fusion (pineapple, ginger), Mango Ecstasy (mango, ginger),
    Pine Mist (pineapple, ginger, mint).
  - Floral Elixir (sobolo, hibiscus): 250 ml ₵10.
  - Spring Rolls, pack of 7: ₵30. Samosa, pack of 6: ₵30.
  - MashKe: ₵10 (flavour changes; ask).
  - Custom Order: price on request.
  - Combo: four samosas and one Pine Fusion, ₵25.
- **OPEN:** "Kenkey Puree" appears in the homepage marquee and the contact form but not on the menu.
  Is it sold, and at what price?
- **OPEN:** Is the "Contact" form meant to send anywhere? Today it shows "Message Sent!" but sends nothing.

## Brand Commitments
- Name: Nibble Nation. Line: "Juice up your day, nibble your way." **(inferred from footer copy)**
- Logo: `public/logo.png` (round badge). Orange `#F07500` / deep orange, yellow `#FFD93D`, cream,
  dark brown `#1A0E00`. Display type Bebas Neue, Playfair Display italic, a sketch face
  (Cabin Sketch) on About, Dancing Script for prices. **(incumbent; whether these are fixed is OPEN)**
- Photos: real product shots in `src/assets` (bottled juices, samosas, spring rolls, sobolo, MashKe)
  and cut-out ingredient images.
- Website built by Arcadia Studio (co.studioarcadia.dev), which lists it as a client project.

## Evidence on Hand
- Real product photos (see above) and the founders' origin story on About.
- **None exist and none may be invented:** reviews, ratings, customer counts, a second location,
  awards or press. The About page currently shows "★★★★★ Student Rating" and "2 Campus Locations
  (coming soon)"; neither is backed by anything in the repo.
- **OPEN:** Instagram profile URL (the footer icon points at instagram.com itself).
- **OPEN:** reply time on WhatsApp (the site says "we usually reply within minutes").

## Product Principles
1. Ordering is one tap from anywhere: the cart and WhatsApp are never far away.
2. Show the real food, real prices and the real place; never invent proof.
3. Speak like a student to a student: plain, specific, friendly.
4. Fast on a cheap phone on campus data.

## Accessibility & Inclusion
Works on small Android phones on mobile data; keyboard and screen-reader use should work; everything
must still work with reduced motion. **(inferred)**
