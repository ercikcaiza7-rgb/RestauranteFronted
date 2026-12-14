---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when styling web components, pages, or full Angular applications to avoid generic aesthetics.
---

# Frontend Design & UI/UX Skill

## Design Thinking
Before writing CSS, commit to a clear aesthetic direction tailored to a modern gastronomic restaurant ("Restaurante ITQ"):
- **Tone**: Warm, editorial, appetizing, clean, and trustworthy (warm ivory/alabaster surfaces, deep charcoal/forest ink, terracotta/saffron gastronomic accents).
- **Typography**: Pair expressive display headings (serif or refined geometric sans) with crisp, highly legible body fonts and tabular numbers for prices (`font-variant-numeric: tabular-nums`).
- **Spatial Composition**: Generous whitespace, balanced card proportions, clear visual hierarchy, and responsive grids that adapt seamlessly from mobile (360px) to desktop.

## Implementation Standards
1. **CSS Architecture**: Define semantic CSS custom properties (`--bg-page`, `--bg-surface`, `--text-primary`, `--accent-primary`, `--accent-warm`, `--radius-lg`, `--shadow-soft`) in `styles.css`.
2. **Micro-interactions & Polish**: Smooth transitions (`200ms ease`), subtle elevation on card hover, clear `:focus-visible` states for accessibility, and crisp status badges.
3. **Strict Angular Safety**: Never alter routing, guards, interceptors, API URLs, or component TypeScript logic when applying visual refinements.
