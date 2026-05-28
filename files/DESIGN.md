# DESIGN.md — Barnacle Design System Reference

## Design Language: Neo-Brutalism

Barnacle looks like a hacker zine printed on newsprint.
Loud borders. Hard shadows. Cream background. Bold uppercase type.
Every element has physical weight. Nothing is soft or subtle.

---

## Color Tokens (use as CSS variables)

```css
:root {
  --neo-bg: #FFFDF5;        /* cream canvas */
  --neo-black: #000000;     /* all borders, text, shadows */
  --neo-accent: #FF6B6B;    /* red — danger, critical, CTA */
  --neo-secondary: #FFD93D; /* yellow — safe, secondary */
  --neo-muted: #C4B5FD;     /* violet — info, medium risk */
  --neo-white: #FFFFFF;     /* contrast panels */
}
```

## Tailwind Config Extensions

```js
// tailwind.config.ts
extend: {
  colors: {
    'neo-bg': '#FFFDF5',
    'neo-accent': '#FF6B6B',
    'neo-secondary': '#FFD93D',
    'neo-muted': '#C4B5FD',
  },
  fontFamily: {
    display: ['Space Grotesk', 'sans-serif'],
  },
  boxShadow: {
    'neo-sm': '4px 4px 0px 0px #000',
    'neo': '8px 8px 0px 0px #000',
    'neo-lg': '12px 12px 0px 0px #000',
    'neo-xl': '16px 16px 0px 0px #000',
  },
}
```

---

## Component Recipes

### Button (Primary — Red CTA)
```tsx
<button className="
  bg-neo-accent border-4 border-black
  px-8 py-4 font-black text-lg uppercase tracking-widest
  shadow-[8px_8px_0px_0px_#000]
  hover:shadow-[4px_4px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1
  active:shadow-none active:translate-x-[8px] active:translate-y-[8px]
  transition-all duration-100
">
  SCAN MY GITHUB
</button>
```

### Button (Secondary — Yellow)
```tsx
<button className="
  bg-neo-secondary border-4 border-black
  px-6 py-3 font-bold text-base uppercase tracking-wide
  shadow-[6px_6px_0px_0px_#000]
  active:shadow-none active:translate-x-[6px] active:translate-y-[6px]
  transition-all duration-100
">
  RESCAN
</button>
```

### Card
```tsx
<div className="
  bg-white border-4 border-black
  shadow-[8px_8px_0px_0px_#000]
  hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_#000]
  transition-all duration-200 p-6
">
  {children}
</div>
```

### Risk Badge — CRITICAL
```tsx
<span className="
  bg-neo-accent border-4 border-black rounded-full
  px-4 py-1 font-black text-sm uppercase tracking-widest
  shadow-[4px_4px_0px_0px_#000] rotate-2
">
  CRITICAL
</span>
```

### Risk Badge — SAFE
```tsx
<span className="
  bg-neo-secondary border-4 border-black rounded-full
  px-4 py-1 font-black text-sm uppercase tracking-widest
  shadow-[4px_4px_0px_0px_#000]
">
  SAFE
</span>
```

### Stat Card
```tsx
<div className="bg-neo-muted border-4 border-black shadow-[8px_8px_0px_0px_#000] p-6">
  <p className="font-black text-6xl">{value}</p>
  <p className="font-bold text-sm uppercase tracking-widest mt-2">{label}</p>
</div>
```

---

## Background Patterns

### Hero (halftone dots on cream)
```css
background-color: #FFFDF5;
background-image: radial-gradient(#000 1.5px, transparent 1.5px);
background-size: 20px 20px;
```

### Report section (grid on white)
```css
background-color: #FFFFFF;
background-image:
  linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px),
  linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px);
background-size: 40px 40px;
```

### Alert section (solid red)
```css
background-color: #FF6B6B;
border-top: 4px solid #000;
border-bottom: 4px solid #000;
```

---

## Typography Scale

| Use | Class |
|-----|-------|
| Hero headline | text-8xl font-black uppercase tracking-tighter |
| Section title | text-5xl font-black uppercase |
| Card title | text-2xl font-black uppercase |
| Body | text-lg font-bold |
| Label / badge | text-sm font-black uppercase tracking-widest |
| Stat number | text-6xl font-black |

---

## Page Layout

```
┌────────────────────────────────────────────────┐
│ NAVBAR: [●] BARNACLE          [DOCS] [GITHUB]  │  border-b-4
├────────────────────────────────────────────────┤
│                                                │
│  HERO: halftone bg                            │
│  "BARNACLE" ← massive text-stroke             │
│  "THE GITHUB BREACH HAPPENED..."              │
│  [SCAN MY GITHUB] ← red button               │
│  ↗ floating "3,800 REPOS STOLEN" badge        │
│                                                │
├────────────────────────────────────────────────┤
│  STATS ROW (yellow bg)                         │
│  [31 REPOS] [12 WORKFLOWS] [8 STALE] [RISK:72] │
├────────────────────────────────────────────────┤
│  REPO GRID (grid bg)                           │
│  [Card][Card][Card]                            │
│  [Card][Card][Card]                            │
├────────────────────────────────────────────────┤
│  WORKFLOW AUDIT (violet bg)                    │
│  "THIRD-PARTY ACTIONS DETECTED"               │
│  [Repo → Action → CRITICAL badge]              │
├────────────────────────────────────────────────┤
│  FOOTER (black bg, white text)                 │
│  BARNACLE © 2026 — BUILT WITH CORAL           │
└────────────────────────────────────────────────┘
```

---

## Animations

```css
/* Slow spin for decorative stars */
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow { animation: spin-slow 10s linear infinite; }

/* Scan pulse for loading state */
@keyframes scan-line {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100%); }
}
.animate-scan { animation: scan-line 1.5s ease-in-out infinite; }
```

---

## Risk Color Mapping

| Risk Level | Background | Usage |
|-----------|-----------|-------|
| CRITICAL | #FF6B6B (red) | Third-party Actions, known CVEs |
| HIGH | #FF6B6B (red, lighter) | Public stale repos |
| MEDIUM | #C4B5FD (violet) | Old repos, many open issues |
| LOW | #FFD93D (yellow) | Archived, forks |
| SAFE | #FFD93D (yellow) | Active, private, no workflows |
