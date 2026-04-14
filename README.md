# UI Maestro — Copilot Chat Participant

> Transform ordinary frontend code into a $100,000 SaaS experience — premium typography, curated colour, scroll animations, custom cursors, and micro-interactions.

## Commands

Open GitHub Copilot Chat and type `@maestro` followed by a slash command:

| Command | Description |
|---|---|
| `@maestro /create [description]` | Generate a premium animated component from scratch |
| `@maestro /review` | Deep UI/UX audit of your active file (scores 7 dimensions) |
| `@maestro /upgrade` | Rewrite your active file to $100k quality |
| `@maestro /motion` | Add scroll reveals, custom cursor, entrance + hover animations |
| `@maestro /tokens [context]` | Generate a complete design token system |

## Examples

```
@maestro /create a SaaS pricing section with three tiers, animated on scroll, dark luxury style

@maestro /review
(with your Hero.tsx open — gets a 7-dimension audit with scores and line citations)

@maestro /upgrade
(with any component open — full rewrite with premium fonts, motion, and polish)

@maestro /motion
(adds IntersectionObserver scroll reveals + custom cursor to your open file)

@maestro /tokens a B2B legal SaaS targeting enterprise clients
```

## Settings

Open **Settings → UI Maestro** to configure:

| Setting | Options | Default |
|---|---|---|
| `uiMaestro.style` | `dark-luxury`, `light-editorial`, `brutalist`, `glassmorphism`, `retro-futurist` | `dark-luxury` |
| `uiMaestro.framework` | `react-tailwind`, `react-css`, `html-css`, `vue`, `svelte` | `react-tailwind` |
| `uiMaestro.verboseReview` | `true` / `false` | `true` |

## What "Review" Audits

Every `/review` scores these 7 dimensions from 1–10 with specific line references and fix snippets:

1. **Visual Hierarchy** — typography scale, weight contrast, reading order
2. **Colour & Contrast** — WCAG compliance, palette cohesion, dark mode readiness
3. **Motion & Animation** — what's missing, what's cheap, what's purposeful
4. **Layout & Spacing** — grid consistency, responsive behaviour, optical alignment
5. **Typography** — font choices, line height, letter spacing, measure
6. **Interactivity & Feedback** — hover states, focus indicators, loading/error states
7. **SaaS Premium Score** — $5k vs $20k vs $50k vs $100k product rating + top 3 quick wins

## What "Upgrade" Does

- Replaces generic fonts (Inter, Arial) with premium display typefaces (Syne, Clash Display, Cabinet Grotesk)
- Rebuilds colour system as CSS custom properties with a curated palette
- Adds entrance animations (CSS keyframes or Framer Motion depending on framework)
- Adds IntersectionObserver scroll-triggered reveals
- Adds hover micro-interactions on all interactive elements
- Improves layout with intentional negative space
- Makes fully responsive (mobile-first)
- Adds custom cursor for full-page layouts
- Adds scroll progress indicator for long pages
- Ensures `prefers-reduced-motion` is respected throughout

## Requirements

- VS Code 1.95+
- GitHub Copilot subscription (for model access)
- GitHub Copilot Chat extension enabled

## Installation (Development)

```bash
git clone https://github.com/your-username/copilot-ui-maestro
cd copilot-ui-maestro
npm install
# Press F5 in VS Code to launch Extension Development Host
```

## Packaging for Distribution

```bash
npm install -g @vscode/vsce
vsce package
# Produces: copilot-ui-maestro-1.0.0.vsix
```

Install the `.vsix` via **Extensions → Install from VSIX**.
