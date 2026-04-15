# Design Brief

**Tone & Direction:** Premium educational platform blending credibility with warmth. Clean, professional, approachable—designed for parents booking handwriting course sessions. Purple used strategically for trust and learning, not overwhelming. Serif typography conveys instructor expertise; sans-serif ensures navigation clarity.

**Color Palette**
| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary | 0.55 0.18 305 | 0.72 0.15 310 | Purple trust accent, buttons, active states |
| Secondary | 0.92 0.02 280 | 0.28 0.01 280 | Neutral depth, card backgrounds |
| Accent | 0.72 0.08 80 | 0.78 0.08 80 | Warm gold for success/confirmation |
| Background | 0.98 0.01 275 | 0.15 0.01 280 | Warm white/deep charcoal |
| Foreground | 0.2 0.02 280 | 0.92 0.01 280 | Dark text / light text |
| Muted | 0.88 0.01 280 | 0.28 0.01 280 | Disabled states, helper text |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Error states only |

**Typography**
| Layer | Font | Usage |
|-------|------|-------|
| Display | Fraunces (serif) | Page headings, instructor name, hero mission |
| Body | DM Sans (sans-serif) | Navigation, body copy, forms, CTAs |
| Mono | Geist Mono (monospace) | Form labels, data display |

**Structural Zones**
| Zone | Treatment |
|------|-----------|
| Header/Nav | Light background with subtle top border in primary, navigation links in body font |
| Hero | Full-width section with accent background tint, large Fraunces heading, warm gold accents |
| Content Cards | `bg-card` with `border border-border`, shadow-sm for depth, padding 1.5rem |
| Form Inputs | `bg-input` with `border border-input`, ring on focus using primary color |
| Sections | Alternate `bg-secondary/20` every other section for rhythm |
| Footer | Simple centered layout, small text, subtle border-top in muted |

**Spacing & Rhythm:** 6px base unit, generous breathing room between sections (3rem vertical). Mobile-first design with `sm:`, `md:`, `lg:` breakpoints. Cards use 1.5rem padding, sections 2-3rem margins.

**Component Patterns**
- **Button Primary:** bg-primary, text-primary-foreground, rounded-lg, hover:opacity-90
- **Button Secondary:** bg-secondary, text-secondary-foreground, border border-border
- **Form Group:** flex flex-col gap-1.5, label in mono font small, input with ring on focus
- **Card:** card-elevated utility, consistent 12px border-radius across all cards

**Motion:** Single transition preset `transition-smooth` (0.3s cubic-bezier) for all interactive elements. Entrance animations via opacity fade (200ms). No bouncy or playful motion—refined and purposeful.

**Elevation & Depth:** Depth via background color variance and subtle shadows only (`shadow-sm`). No glow or neon effects. Card-elevated utility provides visual separation.

**Signature Detail:** Serif typography (Fraunces) reserved for key headings conveys educational credibility and instructor authority. Gold accent (#72 08 80) used sparingly for confirmation states and success moments, building positive reinforcement into the booking flow.

**Constraints:** No dark mode toggle required—light mode primary design. One primary CTA per page maximum. Form fields use consistent ring style. Navigation always visible, no hamburger menus on mobile (flex-wrap instead).
