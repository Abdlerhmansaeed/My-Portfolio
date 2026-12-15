# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

1. **Hiring managers and tech leads** evaluating Abdelrhman for a full-time Flutter engineering role. They skim on mobile, often arrive from LinkedIn or a shared link, and need production evidence and architecture depth fast.
2. **Founders and product teams** evaluating him for contract builds, architecture audits, or consulting. They compare against agencies and need outcomes, process, and a low-friction way to start a conversation.

Both share one job: decide within a minute whether this person can ship reliable mobile software, then make contact.

## Product Purpose

A personal portfolio for Abdelrhman Saeed Ali, a Flutter engineer based in Cairo. It exists to convert attention into a conversation by showing shipped mobile work rather than describing skills. Success means a qualified visitor starts a contact conversation.

## Positioning

An engineer who ships and maintains production multi-repo mobile ecosystems — a 3-in-1 delivery platform (customer, driver, restaurant) and a ride-hailing product with live tracking and payments — using Clean Architecture, BLoC/Cubit, and performance work measured in frames. The proof is live store releases and public repositories, not a list of technologies.

## Operating Context

- Recruiters and clients arrive from LinkedIn, GitHub, or a shared link, often on a phone, in a hurry.
- Projects are judged against agency sites and other Flutter portfolios; the differentiator is shipped production work.
- The site is the primary artifact; there is no CMS and no backend of its own.
- Availability, location, and direct contact channels (email, phone, WhatsApp) are real and current.
- A resume PDF lives at `public/resume.pdf`.

## Capabilities and Constraints

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4. Existing component and data conventions should be preserved where they still serve the work.
- All project content is authored in `src/data/content.ts`; images in `public/assets/images/`.
- The contact form must either send to a real endpoint or clearly open a mail client. It must never show a success state for a message that was not sent.
- No fabricated proof: metrics, testimonials, ratings, or client names that cannot be substantiated must not be presented as verified.
- Projects with no screenshots must be presented honestly (logo, repository, or store link) rather than padded with a single mislabeled "screenshot".
- Light and dark themes are both required and must be genuinely functional.
- Mobile performance is a stated engineering value and must hold on mid-range phones.

## Brand Commitments

- Name: Abdelrhman Saeed Ali. Role: Flutter developer / mobile applications specialist.
- Warm modern editorial palette (crisp ivory `#fbf9f5` and charcoal `#111114` with cobalt `#1d4ed8` and amber `#d97706` accents) with first-class light and dark theme support.
- Testimonials stay in place for now, as decided by the owner. They currently carry role-only attributions ("Project Lead", "Product Manager"), so they must be presented as unverified feedback, not as "verified" endorsements.
- Professional portrait is not available yet; the design must work without it and accept one later.

## Evidence on Hand

- 9 mobile projects with descriptions and tags (`src/data/content.ts`).
- 3 production Google Play & App Store releases: Delivery Ebn El Balad (customer, driver, restaurant — Google Play + App Store for customer and captain), Bid Go Rides, Bid Go Driver.
- Public GitHub repositories: Super Fitness, Flowery Driver, Flowery E-Com, Online Exam App, Live News Aggregator.
- Screenshot sets: Delivery Ebn El Balad (11: 8 Customer + 3 Partner), Super Fitness (9), Flowery E-Com (3), Online Exam App (21). Logo-only assets for Bid Go user and Bid Go driver.
- Employment history: Webbing Agency (current), Elevate Tec (2025). B.Sc. Computer Science, expected 2027.
- Anonymous testimonials (3), attributed by role only. Not independently verified.

## Product Principles

1. **Proof over claims.** Show the shipped artifact and the outcome; if it cannot be shown, say less.
2. **Scan first, depth on demand.** A minute on mobile must reveal who he is, what he ships, and how to reach him.
3. **One visual voice.** A single monochrome system, used consistently, signals engineering discipline.
4. **Real states only.** No fake success, no dead links, no placeholder masquerading as content.
5. **The work leads.** Interface chrome recedes so the apps and their results carry the argument.

## Accessibility & Inclusion

WCAG 2.2 AA: 4.5:1 body contrast in both themes, visible keyboard focus, full keyboard operation of menus and dialogs, reduced-motion support, and semantic headings.
