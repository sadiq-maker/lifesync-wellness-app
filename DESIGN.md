# Design Brief

## Direction

LifeSync Clean — Elegant, light-first wellness dashboard with minimalist card layouts, softest sky blue accents, and smooth fade transitions. Supports light and dark modes for flexible user preference.

## Tone

Refined minimalism — clean surfaces, elegant sky blue hints, purposeful simplicity. Calming, modern, accessible.

## Differentiation

Lightest sky blue accents on pure white/off-white light mode + dark navy/slate dark mode. Solid cards replace glassmorphism. Smooth fade-only transitions. Dark/light toggle in top-left header corner.

## Color Palette

| Token       | OKLCH           | Role                        |
| ----------- | --------------- | --------------------------- |
| background  | 1 0 0 (light)   | Pure white, spacious base   |
| background  | 0.13 0.02 240   | Dark navy slate, dark mode  |
| primary     | 0.93 0.04 215   | Lightest elegant sky blue   |
| foreground  | 0.25 0.01 260   | Charcoal text, light mode   |
| card        | 1 0 0 (light)   | Solid white cards           |
| accent      | 0.72 0.1 215    | Active sky blue, interactive|
| destructive | 0.55 0.2 25     | Red, danger states          |

## Typography

- Display: General Sans — clean, modern, distinctive
- Body: DM Sans — friendly, readable, warm
- Mono: Geist Mono — technical clarity
- Scale: h1 `text-4xl font-bold`, h2 `text-2xl font-bold`, label `text-sm font-medium`, body `text-base`

## Elevation & Depth

Subtle shadow hierarchy: `shadow-card` (0.08 opacity) for standard cards, `shadow-elevated` (0.1 opacity) for interactive elements. No blur or backdrop effects. Depth via shadow and spacing, not complexity.

## Structural Zones

| Zone       | Light Mode                      | Dark Mode                   | Notes                    |
| ---------- | ------------------------------- | --------------------------- | ------------------------ |
| Header     | bg-white border-b border-sky50  | bg-slate-900 border-slate-700 | Toggle button top-left   |
| Content    | bg-background (white)           | bg-background (navy)        | Clean spacious container |
| Cards      | bg-white shadow-card rounded-xl | bg-slate-800 rounded-xl     | Solid surface, minimal   |
| Sidebar    | bg-white border-r               | bg-slate-800 border-slate   | Active: primary accent   |
| Inputs     | bg-white border-sky-100         | bg-slate-700 border-slate   | Focus: ring primary      |

## Spacing & Rhythm

24px section gaps, 16px card padding, 8px micro-spacing. Card stacks at sm:, sidebar collapses to drawer on mobile.

## Component Patterns

- **Buttons**: `btn-primary` (bg-primary text-primary-foreground), `btn-secondary` (bg-secondary), rounded-lg
- **Cards**: `bg-card shadow-card rounded-xl`, fade-in on mount
- **Badges**: semantic colors (accent green, warning orange, destructive red), rounded-full
- **Input**: `bg-white dark:bg-slate-700 border-border focus:ring-2 ring-primary`

## Motion

- **Entrance**: fade-in 0.4s ease-out (opacity + translateY 8px) on page load and card mount
- **Hover**: opacity 0.85, shadow lift on interactive elements
- **Transitions**: all 0.4s ease-out for state changes. No spring, no bounce.

## Constraints

- No glassmorphism, no backdrop-filter, no blur effects
- Light mode: white/light sky backgrounds, charcoal text. Dark mode: navy/slate, light text.
- Cards: solid color, minimal shadow, rounded corners
- Animations: fade-in only (opacity + vertical translate). No spring, bounce, or complex choreography.

## Signature Detail

Lightest sky blue on pure white creates elegant, breathable interface. Dark mode maintains sky blue accent for brand consistency. Clean, distraction-free UX suited to wellness productivity.


