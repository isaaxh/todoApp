# Design System

This project uses a light/dark-adaptive "editorial planning desk" visual system. Light mode is a warm paper surface; dark mode is a deep ink blueprint desk. Interfaces should feel like a planning surface: warm, purposeful, precise, and highly usable.

---

## Stack

- **Framework:** Next.js App Router + React + TypeScript
- **Styling:** Tailwind CSS v4 via `@theme inline` in `app/globals.css`
- **Components:** shadcn-style primitives in `components/ui`
- **Icons:** Lucide React
- **Fonts:** IBM Plex Sans for UI, Fraunces for display headings, IBM Plex Mono for technical labels/code
- **Dark mode:** Custom `ThemeProvider` with localStorage persistence and flash-prevention inline script
- **Utilities:** `cn()` from `@/lib/utils`

---

## Visual Direction

The app is a live AI planning desk, not a generic SaaS dashboard.

- Use dark ink backgrounds, warm paper overlays, amber command accents, teal graph highlights, and occasional violet depth.
- Use glassy panels over a visible blueprint grid texture.
- Prefer large editorial display headings with tight tracking.
- Make controls feel tactile: rounded pills, inner shadows, subtle lift on hover, and visible focus rings.
- Avoid generic purple/white gradients, flat gray panels, and default-looking dashboards.

---

## Tokens

All semantic tokens live in `app/globals.css` and are bridged to Tailwind with `@theme inline`.

| Token              | Light                         | Dark                           | Usage                            |
| ------------------ | ----------------------------- | ------------------------------ | -------------------------------- |
| `background`       | `oklch(0.94 0.032 86)`        | `oklch(0.15 0.038 252)`        | Page canvas                      |
| `foreground`       | `oklch(0.19 0.029 252)`       | `oklch(0.94 0.034 88)`         | Primary text                     |
| `card`             | `oklch(0.985 0.026 92 / 84%)` | `oklch(0.205 0.044 252 / 78%)` | Glass/paper panels               |
| `primary`          | `oklch(0.68 0.165 55)`        | `oklch(0.78 0.16 61)`          | Amber command actions            |
| `accent`           | `oklch(0.78 0.122 174)`       | `oklch(0.77 0.134 178)`        | Teal highlights and graph energy |
| `secondary`        | `oklch(0.86 0.055 184 / 80%)` | `oklch(0.25 0.06 244 / 74%)`   | Secondary surfaces               |
| `muted`            | `oklch(0.88 0.03 84 / 68%)`   | `oklch(0.26 0.052 252 / 64%)`  | Subtle surfaces                  |
| `muted-foreground` | `oklch(0.42 0.036 252)`       | `oklch(0.73 0.042 88)`         | Supporting copy                  |
| `border`           | `oklch(0.24 0.035 252 / 18%)` | `oklch(0.98 0.02 88 / 14%)`    | Panel and input borders          |
| `ring`             | `oklch(0.76 0.14 174)`        | `oklch(0.8 0.15 178)`          | Focus rings                      |
| `destructive`      | `oklch(0.58 0.21 31)`         | `oklch(0.68 0.21 31)`          | Delete/error actions             |

Chart colors use amber, teal, violet, coral, and green variants from `chart-1` through `chart-5`.

---

## Typography

| Token                   | Font          | Usage                                                |
| ----------------------- | ------------- | ---------------------------------------------------- |
| `--font-body`           | IBM Plex Sans | Body text, controls, forms                           |
| `--font-display-family` | Fraunces      | Hero headings, card titles, empty states             |
| `--font-code`           | IBM Plex Mono | Model names, labels, code blocks, technical metadata |

Guidelines:

- Hero headings use `font-display`, very tight tracking, and large scale (`text-5xl` to `text-8xl`).
- Card titles use `font-display text-xl font-bold tracking-tight`.
- Technical eyebrows use `.micro-label`: mono, uppercase, wide tracking.
- Body copy should stay readable with `leading-7` or `leading-8`.

---

## Core Utilities

Defined in `app/globals.css`:

- `.planner-bg`: layered blueprint grid, amber orb, teal orb, violet depth glow.
- `.glass-panel`: high-impact translucent hero/header panel with inner highlight.
- `.paper-card`: default card treatment with translucent surface and deep shadow.
- `.blueprint-surface`: compact grid surface for graphs and empty states.
- `.command-strip`: amber-to-teal-to-violet strip used for command moments.
- `.micro-label`: technical uppercase label style.

---

## Utility Classes

| Class              | Purpose                                         |
| ------------------ | ----------------------------------------------- |
| `.planner-bg`      | Blueprint grid background with colored glows    |
| `.paper-card`      | Translucent card panel with shadow              |
| `.glass-panel`     | High-impact translucent hero/header panel       |
| `.blueprint-surface` | Compact grid surface for graphs and empty states |
| `.command-strip`   | Amber-to-teal-to-violet gradient strip          |
| `.micro-label`     | Technical uppercase label style (mono, tracked) |
| `.overflow-fade`   | Faded edge on scrollable overflow containers    |
| `.overdue-indicator` | Subtle red left-border for overdue items      |

## Components

### Paper Card (`.paper-card`)

The primary content container. Rounded, translucent, and tactile with deep shadow. Used for the main todo panel.

### Buttons

- **Default variant**: amber-themed with `.command-strip` hover effect, pill radius, bold type
- **Outline variant**: translucent with border, reveals amber/teal on hover
- **Ghost variant**: minimal, used for icon actions in TodoItem
- Size `xs` is used for filter tabs and tag toggles

### Inputs & Textareas

Rounded, translucent backgrounds, inner shadows, and strong teal focus rings. Date inputs get `color-scheme: dark` in dark mode with inverted calendar picker icon.

### Tags

Rendered as `font-mono` pills with secondary background. Added inline via Input with Enter/comma key handler. Built-in tag suggestions shown as dashed-border buttons.

### Priority Badges

Three levels using semantic colors:
- **High**: `destructive` tint
- **Medium**: `primary` (amber) tint
- **Low**: `accent` (teal) tint

Rendered as `.micro-label` pills inline with the todo title.

### FilterBar

Pill-style toggle group using Button size `xs`. Shows count badges with `font-mono` numerals. Three states: All, Active, Completed.

### UndoToast

Fixed-position slide-up toast at bottom-center. Uses `.paper-card` styling with Undo button and dismiss X. Auto-dismisses after 5 seconds.

### ThemeToggle

Icon button in the header with sun/moon icon swap. Persists to localStorage with an inline `<script>` in `layout.tsx` that sets `.dark` class before paint.

---

## Layout

Centered single-column layout capped at `max-w-xl` for focused task management:

```tsx
<main className="flex-1 w-full planner-bg min-h-screen">
  <div className="max-w-xl mx-auto">
    <div className="paper-card p-5 lg:p-6 space-y-5">
```

The sticky header uses `backdrop-blur-md` with a border separator. Content area is a `paper-card` panel with consistent spacing.

Mobile remains single-column with responsive padding (`p-4 lg:p-8`).

---

## Interaction

- Hover lift: `hover:-translate-y-0.5`
- Focus: `focus-visible:ring-ring/50 focus-visible:ring-[3px]`
- Disabled: `disabled:pointer-events-none disabled:opacity-50`
- Page entrance: `animate-fade-up` and `animate-scale-in`
- Keep motion subtle and purposeful; avoid decorative loops that distract from editing.

---

## Accessibility

- Preserve visible focus rings on all interactive controls.
- Keep text contrast high on translucent panels.
- Provide text representations for graphs and generated data.
- Controls must remain usable on mobile, especially add/remove/edit actions.
