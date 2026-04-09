# Design Brief

## Purpose & Tone
VV Mart is a warm, trustworthy neighborhood general store website for Sembakkam. Tone: approachable, established, authentic — like stepping into a familiar shop with integrity.

## Visual Direction
Warm earthy palette reflecting Indian spice heritage and community shopkeeper warmth. Serif typography for dignity without formality. Card-based layout with soft radii, welcoming rhythm.

## Color Palette

| Token | Light (OKLCH) | Dark (OKLCH) | Usage |
|-------|---------------|-------------|-------|
| Primary | 0.62 0.15 31 | 0.72 0.12 35 | Terracotta/rust – brand buttons, highlights |
| Secondary | 0.94 0.05 86 | 0.35 0.05 90 | Warm sand – backgrounds, cards |
| Accent | 0.45 0.1 155 | 0.65 0.1 160 | Deep forest green – stability, active states |
| Background | 0.98 0.02 90 | 0.22 0.02 310 | Cream off-white / warm dark |
| Foreground | 0.18 0.02 310 | 0.96 0.02 90 | Deep charcoal / cream text |
| Border | 0.92 0.02 90 | 0.35 0.02 310 | Subtle dividers, accessible contrast |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Red for warnings only |

## Typography
- **Display**: Fraunces (distinctive serif, shopkeeper dignity)
- **Body**: Lora (readable, warm character, approachable serif)
- **Mono**: GeistMono (clean technical fallback)
- **Type Scale**: 12/14/16/18/20/24/32/40px base sizes with serif hierarchy

## Shape Language
- Border radius: 12px (soft, welcoming, not corporate-sharp)
- Card shadows: subtle `shadow-sm` for depth without drama
- Spacing: 16px baseline grid for comfortable rhythm

## Structural Zones

| Zone | Style | Purpose |
|------|-------|---------|
| Header | bg-secondary, border-b border-border | Navigation, VV Mart branding with accent bar |
| Hero | bg-background, card overlay with product hero | Featured category showcase |
| Product Grid | bg-background, card-based layout (2-3 cols mobile) | Browse products by category |
| Footer | bg-muted/40, border-t border-border | Location, hours, contact placeholder |

## Responsive Breakpoints
- Mobile: 320px (single column cards)
- Tablet: 768px (2 columns)
- Desktop: 1024px (3 columns, wider spacing)

## Component Patterns
- Cards: bg-card, rounded-lg, shadow-xs for elevation
- Buttons: Primary (bg-primary), Secondary (bg-secondary), hover states with accent
- Inputs: bg-input, border-border, focus:ring-ring
- Typography: display font for headings, body font for copy

## Motion
- Smooth transitions: 0.3s ease on hover/focus
- Card lift on hover: subtle scale transform
- No heavy animations – focus on clarity over delight

## Constraints
- No dark mode toggle on initial release (light-only)
- Browsing-only interface – no cart/checkout
- Mobile-first responsive design
- Accessibility: AA+ contrast on all text/interactive elements

## Signature Detail
Warm serif typography throughout creates approachable dignity; terracotta accent on hero headline anchors brand warmth without shouting.
