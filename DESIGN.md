# Design

A warm modern editorial portfolio centered around an **interactive mobile device showcase**. Crisp ivory and warm stone surfaces, expressive editorial typography, cobalt & amber accents, rounded cards, and 60fps spring animations tuned for mobile performance.

## Thesis

A mobile engineer's portfolio should feel alive like the software it showcases. Visitors immediately interact with shipped apps inside a realistic smartphone frame in the hero and work showcase, then dive into engineering case studies on demand.

## Palette

Semantic tokens are defined in `src/app/globals.css` and consumed as Tailwind utilities (`bg-paper`, `bg-panel`, `bg-surface`, `text-ink`, `text-muted`, `border-rule`, `bg-accent`, `text-accent`, `text-warm`, `text-live`).

| Token | Light (Default) | Dark (`.dark`) |
|---|---|---|
| `--paper` | `#fbf9f5` | `#111114` |
| `--panel` | `#ffffff` | `#19191e` |
| `--surface` | `#f2eee6` | `#222229` |
| `--ink` | `#16161a` | `#f5f2eb` |
| `--muted` | `#5d5c66` | `#a3a0a8` |
| `--rule` | `#e4dfd5` | `#2b2b34` |
| `--accent` | `#1d4ed8` | `#60a5fa` |
| `--warm` | `#d97706` | `#f59e0b` |
| `--live` | `#0f766e` | `#34d399` |

## Typography

- **Archivo** (`--font-archivo`) for display and interface text.
- **Instrument Serif** (`--font-instrument-serif`) for expressive editorial italic highlights.
- **Geist Mono** (`--font-geist-mono`) for badges, telemetry, and spec labels.

## Components

- **Hero & Phone Showcase**: Two-column editorial hero featuring a live interactive `PhoneMockup` with `layoutId` spring project tabs, swipeable/tappable real app screenshots, and interactive production app cards for Google Play releases.
- **Work Showcase**: Filterable project cards (`All`, `Live & Production`, `Open Source`) paired with a sticky `PhoneMockup` preview stage on desktop and responsive previews on mobile.
- **Capabilities, Experience, Feedback, Contact**: Rounded editorial cards (`rounded-2xl` / `rounded-3xl`), numbered service cards, timeline indicators, copyable direct contact channels, and honest form dispatch.

## Motion & Mobile 60fps Performance

- Powered by `motion/react` (`LazyMotion` + `domAnimation`) with `<MotionConfig reducedMotion="user">`.
- Animations strictly target GPU-composited properties (`transform`, `opacity`) with single-pass `viewport={{ once: true, amount: 0.12 }}` reveals.
- Avoids heavy `backdrop-blur` filters and multi-layer animated shadows so mid-range mobile devices stay smooth at 60fps.
