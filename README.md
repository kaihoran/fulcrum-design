# Fulcrum Studio — Design System

Fulcrum Studio is a **mobile‑first, fully responsive life management app** — a single place to pull together the everyday: planning, journaling, tasks, health, AI assistance, and more. Think of it as the *fulcrum* between the many fragmented tools people already use.

This design system captures Fulcrum's visual and interaction language so any designer or agent can produce on‑brand screens, decks, prototypes, or production UI.

---

## Sources & inputs used to build this system

The system was seeded from materials the team provided. We don't assume future readers can open these, but we record them for traceability.

**Screenshots (in `uploads/`)**
- `Screenshot 2026-04-20 at 5.34.02 PM.png` — Home + Voice AI screens ("Hello Rehan / How can I help you today", "Speak your thoughts homie"). Establishes the serif display + mesh orb.
- `Screenshot 2026-04-20 at 5.34.36 PM.png` — Brand mesh orb on a dotted grid, floating between axes labelled *People* / *Sustainability*. Establishes the magenta‑core → cyan → violet gradient motif.
- `Screenshot 2026-04-20 at 5.36.23 PM.png` — Six‑screen app mosaic: Good Morning home, Activate Agent, meal scanner, scan result, New Chat gradient card, chat composer. Establishes the surface system, pill buttons, composer, and card chromatics.

**Vibe reference**
- [useheadstart.com](https://useheadstart.com) — *minimal layouts, mesh gradients, clear interaction patterns, tasteful micro‑animations.* We adopt the feel (soft neutral canvas, one gradient focal point per screen, subdued motion) but not any specific UI.

No codebase or Figma file was attached. All components in `ui_kits/` are **interpretive recreations** of the mosaic screenshots, built to be consistent with one another — not pixel reproductions of existing production code.

---

## Index

Root files
- `README.md` — this file (overview, content, visuals, iconography)
- `SKILL.md` — Agent Skills–compatible manifest; read this if you're an agent
- `colors_and_type.css` — base + semantic tokens; import this first
- `assets/` — logos, icons, mesh gradient PNGs, placeholder imagery
- `fonts/` — webfonts (see *Typography* below)
- `preview/` — Design System tab cards (registered assets)
- `ui_kits/fulcrum-app/` — mobile UI kit + clickthrough prototype

UI kits
- `ui_kits/fulcrum-app/index.html` — interactive mobile prototype (home → chat → scan → capture)

Sections in this README
1. Content fundamentals (voice, tone, casing, copy examples)
2. Visual foundations (color, type, mesh system, spacing, motion, elevation, …)
3. Iconography
4. Caveats

---

## 1. Content fundamentals

Fulcrum talks like **a calm, slightly poetic friend** — never corporate, never clinical, never hypey. It is a life app, so the copy is personal, warm, and unafraid of a little softness.

**Voice attributes**
- **Warm, second‑person.** Addresses the user as *you*. The app says *I* sparingly — mostly in AI‑speak moments ("I'm completely onboard with the color palette…").
- **Sentence case everywhere.** Titles, buttons, nav items. No Title Case, no ALL CAPS except small labels like "9:41" status or "JUST NOW" timestamps (which can also be sentence case — team's call).
- **Short.** Headlines are 2–4 words per line, stacked. Body copy rarely runs more than two sentences.
- **Present tense, active.** "Read me a book" not "Would you like me to read you a book".
- **Light, occasional slang.** *"Speak your thoughts homie"* — a moment of playful intimacy. Use sparingly, once per screen max, and only in moments where the user isn't being asked to do something high‑stakes.
- **No exclamation marks in promos.** Excitement is shown with gradient + motion, not with punctuation.

**Casing rules**
- Buttons: sentence case — `Continue`, `Get Pro 15%`, `Close Chat`
- Screen titles: sentence case, often no period
- System text (time, terms links, errors): sentence case
- Emoji: **not** part of the brand. Use real iconography or the mesh orb glyph instead.

**Copy examples (to match)**
| Context | Copy |
|---|---|
| Home greeting | *Hello Rehan* / *How can i help you today* |
| Voice prompt | *Speak your thoughts homie* |
| Composer placeholder | *Tap on AI to start speaking…* / *Write down instead…* |
| Good morning hero | *Good Morning* |
| Empty scan state | *Capture the full meal* |
| Scan success | *Perfect! Scan now.* |
| Legal | *By tapping 'Continue' and using our app, you're agreeing to our Terms of Service and Privacy Policy* |

**Things to avoid**
- "Leverage", "seamless", "unlock", "empower", "elevate", growth‑deck verbs
- Emoji in product surfaces
- Exclamation stacks, all‑caps shouting, "!!!"
- Over‑explaining — the mesh orb and the composer do the talking

---

## 2. Visual foundations

### Color

A **warm‑neutral canvas** (near‑white, faintly lilac) carries the app. Color only ever appears as:

1. A **mesh gradient** — the brand's single expressive element, used as an orb, a card fill, or a glow behind a CTA.
2. **Text tokens** — near‑black `ink` for body, a dusty lavender `accent` for display serif words that should sing.
3. **Status tokens** — a single muted green for success, a soft coral for destructive, a warm amber for paid/pro.

There is **no hard brand primary**. The gradient is the brand.

| Token | Value | Role |
|---|---|---|
| `--surface` | `oklch(98.2% 0.006 300)` | app background, faintly lilac white |
| `--surface-raised` | `oklch(99.5% 0.003 300)` | cards, sheets |
| `--surface-sunken` | `oklch(96% 0.008 300)` | input fields, disabled |
| `--ink` | `oklch(18% 0.02 285)` | primary text |
| `--ink-2` | `oklch(42% 0.02 285)` | secondary text |
| `--ink-3` | `oklch(65% 0.015 285)` | tertiary / placeholders |
| `--accent` | `oklch(62% 0.12 295)` | dusty lavender for display serif |
| `--line` | `oklch(90% 0.008 300)` | hairline borders |
| `--success` | `oklch(72% 0.14 155)` | ✓ checks |
| `--danger` | `oklch(70% 0.16 25)` | destructive |
| `--gold` | `oklch(82% 0.13 85)` | Pro / paid moments |

**Mesh gradient palette** (used in `radial-gradient` stacks; see `colors_and_type.css` for the canonical recipes)
- Magenta core: `oklch(70% 0.22 350)`
- Cyan bloom: `oklch(82% 0.11 220)`
- Violet wash: `oklch(70% 0.14 290)`
- Peach edge: `oklch(88% 0.08 50)`
- Mint edge: `oklch(88% 0.09 160)`

### Typography

**Display — serif.** A high‑contrast modern serif used for greetings, screen titles, and emotional moments. Set in the `--accent` lavender OR in `--ink`. Often broken into short stacked lines. Primary choice: **Instrument Serif** (Google Fonts). Nearest licensed match to the screenshots' "PP Editorial New / Canela" feel. → *flagged substitution.*

**Body — grotesque sans.** Steady, calm, 14–17px. Primary choice: **Inter Tight** (self-hosted variable font in `fonts/`). Used for body, labels, buttons, system.

**Mono — for legal/timestamps (rare).** `JetBrains Mono`.

Type scale (desktop / mobile is responsive)
- `--h1` 56/1.05 Instrument Serif
- `--h2` 40/1.1 Instrument Serif
- `--h3` 28/1.15 Instrument Serif
- `--title` 20/1.3 Inter Tight 500
- `--body` 16/1.5 Inter Tight 400
- `--small` 14/1.45 Inter Tight 400
- `--caption` 12/1.4 Inter Tight 500, +2% tracking

### Backgrounds

- **Default app background:** flat warm near‑white. No texture.
- **Dotted grid** (sparingly, on brand moments — landing, activation): 1px dots, 24px spacing, `--ink-3` at 14% alpha.
- **Mesh orb / mesh card:** the expressive element. Always soft, always blurred, always the focal point. Never two mesh areas competing on one screen.
- **No photography by default.** If imagery is needed, the team supplies it; we don't generate or stock.

### Mesh gradient system (the signature)

Three canonical mesh recipes, each a stack of 3–5 `radial-gradient`s with `filter: blur(40–80px)` on an underlying element:
1. **Aurora** — magenta core → cyan → violet. The brand mark.
2. **Dawn** — peach → pink → lilac. Warm, used for Pro / upsell.
3. **Meadow** — mint → cyan → lavender. Calm, used for scan/capture flows.

Mesh blobs move slowly (`@keyframes drift`, 20s ease‑in‑out infinite) — the only ambient motion in the app.

### Spacing

4px base grid. Tokens: `--s-1: 4px` through `--s-10: 80px`. Most component padding is `--s-4` (16px) or `--s-5` (20px). Screen gutters `--s-5` on mobile, `--s-8` (32px) on desktop.

### Corner radii

- `--r-sm` 8px — chips, tags
- `--r-md` 14px — buttons, inputs
- `--r-lg` 20px — small cards
- `--r-xl` 28px — sheets, big cards
- `--r-2xl` 40px — phone‑frame‑like rounded hero containers
- `--r-full` 9999px — pills, orbs

### Elevation & shadows

Shadows are **soft, low‑contrast, lilac‑tinted** — never gray, never hard drop. Three levels only.

- `--shadow-1` — `0 1px 2px oklch(30% 0.05 290 / 0.04)` — inputs resting
- `--shadow-2` — `0 8px 24px -8px oklch(30% 0.05 290 / 0.10)` — cards, composer
- `--shadow-3` — `0 24px 60px -20px oklch(30% 0.05 290 / 0.18)` — floating sheets, modal

Cards also carry a 1px `--line` border for crispness on white.

### Borders & lines

- 1px hairlines in `--line` for cards, inputs, dividers.
- **No heavy borders.** No colored left‑border‑accent cards.
- Focus ring: 2px solid `--accent`, 2px offset.

### Transparency & blur

Used for two jobs only:
1. **Mesh containers** — `backdrop-filter: blur(30px) saturate(1.2)` behind the orb to keep background readable.
2. **Sticky chrome** — status bar area, bottom composer: `backdrop-filter: blur(20px)` over an 80% `--surface` layer.

Never apply blur for decoration alone.

### Motion

Motion is **slow, soft, and optional**. The app should feel legible with `prefers-reduced-motion`.

- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-out-soft`) for entrances; `cubic-bezier(0.4, 0, 1, 1)` for exits.
- **Durations:** 180ms (tap), 280ms (hover), 420ms (screen transition), 20s (mesh drift).
- **Entrances:** fade + 8px upward translate. No scale‑in, no bounce, no spring overshoot on UI elements. (Reserve spring for the mesh orb only.)
- **Hover:** on desktop, buttons nudge to `--surface-raised` OR lift by `--shadow-2 → --shadow-3`. No color inversion.
- **Press:** 0.97 scale + 120ms. Tactile but subtle.
- **Mesh drift:** the orb's internal blobs translate ±12px over 20s, `ease-in-out infinite alternate`. This is the one ambient animation.

### Layout rules

- **Mobile‑first.** Designs are set at 390px width and scale up. Max content column on desktop: 720px for reading, 1120px for dashboards.
- **Fixed elements on mobile:** status bar chrome (top), composer or primary CTA (bottom). Everything else scrolls.
- **Safe area:** 20px horizontal gutters, 24–48px vertical breathing room at screen top.
- **One focal point per screen** — usually the mesh orb, the serif greeting, or the primary card. Never compete.

### Cards

Rounded `--r-xl` (28px) corners, 1px `--line` border, `--surface-raised` fill, `--shadow-2`. 20px padding. Interior content aligned to card's own grid — not the screen grid.

### Buttons

- **Primary pill.** `--r-full`, `--ink` fill, `--surface` text, 44px tall (min tap target), 20px horizontal padding. Hover: lift to `--shadow-2`. Press: 0.97 scale.
- **Soft pill.** `--r-full`, `--surface-raised` fill, `--ink` text, 1px `--line` border. Used for chips ("Get Pro 15%", "Close Chat", "Read me a book").
- **Gradient pill (rare).** Pink `Continue` style — `Dawn` mesh fill behind, `--ink` text, no border. Reserved for hero CTAs.
- **Icon button.** 40×40, `--r-full`, `--surface-raised`, 1px `--line`.

### Inputs

- `--r-full` or `--r-lg` for composer‑style rounded fields
- `--surface-sunken` fill, no border, `--shadow-1`
- 48px tall on mobile
- Placeholder in `--ink-3`
- Focus: 2px `--accent` ring, no border change

---

## 3. Iconography

See `assets/icons/` and the Iconography card in the Design System tab.

**System:** Fulcrum uses **Material Symbols — Rounded** as its base icon set. Rounded corners, generous curves, and a variable-font axis (weight / fill / grade / optical size) that tunes beautifully to Fulcrum's soft, calm surfaces. Served as a variable icon font from Google Fonts.
→ *flagged substitution — no codebase icon font was provided; Material Symbols Rounded was chosen for its warm, rounded geometry that complements the serif display and mesh gradients.*

**Usage rules**
- Default axes: `opsz 24`, `wght 200`, `FILL 0`, `GRAD -25`. Airy stroke by design. Bump `wght` to 300 on emphasis, never past 400.
- Size: 24px nominal; 20px in dense chrome; 28–32px in hero moments.
- Color: `--ink-2` resting, `--ink` active. Never colored tints except `--success` on the status check.
- **Fill:** `FILL 0` (outlined) by default. Use `FILL 1` only for selected tabs or the composer send button.
- **Emoji:** not part of the brand. Don't use them in product surfaces.

**Custom glyphs**
- The **mesh orb** itself functions as the brand glyph — a soft aurora circle. Export at 64, 128, 256px PNG for places where a real gradient element isn't practical (favicon, app icon, loading spinner).

**Where to get the set**
- Stylesheet: `https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0`
- Usage: `<span class="ms">attach_file</span>` with `.ms { font-family: 'Material Symbols Rounded'; font-variation-settings: 'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24; }`
- Browse names: <https://fonts.google.com/icons?icon.style=Rounded>

---

## 4. Caveats — please read

The items below are places I made a judgment call or flagged a substitution. Any of these are great candidates for a follow‑up round.

1. **Fonts are self-hosted brand files.** Instrument Serif (Regular + Italic), Inter Tight (variable + italic), and JetBrains Mono (variable + italic) are all loaded from `fonts/` via `@font-face` in `colors_and_type.css`. If you have the licensed files, drop them in `fonts/` and update `colors_and_type.css`.
2. **Icons are Material Symbols Rounded.** No icon font was provided. If Fulcrum has its own set, swap it in and update the Iconography section.
3. **No codebase or Figma.** Components in `ui_kits/fulcrum-app/` are interpretive — consistent with the screenshots, but not pixel‑perfect reproductions of real production code.
4. **Single product assumed.** Screenshots show the mobile app only. I have *not* built a marketing‑site or desktop‑web UI kit. If those exist, attach their materials and we can add them.
5. **Brand name / logo.** There is no logo in the materials. I've used a wordmark set in Instrument Serif as a placeholder and the mesh orb as a symbol mark. Provide a real logo and we'll swap.
6. **Voice examples.** I inferred tone from three copy fragments ("Speak your thoughts homie", "How can i help you today", "Perfect! Scan now."). If Fulcrum has a real voice doc, share it and I'll reconcile.

---

**Next step for the team:** review the Design System tab, flag what's off, and send me the real fonts + logo. I'll make another pass.
