# Blink UI Design Direction

## Direction

Blink will use an editorial dark interface inspired by the supplied Hexora reference: restrained black surfaces, precise rules, large typographic moments, compact utility labels, and product UI fragments that feel authored rather than decorative. The page should feel like a calm eye-care instrument, not a generic AI landing page.

## Core principles

1. **Quiet precision:** use thin rules, measured spacing, and purposeful alignment instead of visual noise.
2. **Human rhythm:** pair a warm display face with a practical sans-serif so the 20-20-20 message feels both personal and useful.
3. **One clear gesture:** the main visual is a crafted eye mark and a focus timeline, not a collection of floating objects.
4. **Mobile first:** the reading order is headline, action, visual, rhythm, product details, download. Every control remains touch-friendly and readable.

## Palette

- Ink: `#070908` for the page foundation.
- Charcoal: `#111412` and `#171b18` for panels and product UI.
- Bone: `#f2f0e8` for primary text.
- Ash: `#a8ada3` for supporting copy.
- Signal lime: `#d7f36a` for active states and key actions.
- Quiet blue: `#8ca8bd` for the eye illustration and measured data marks.
- Legacy orange/coral values are remapped to quiet blue and signal lime across shared legal-page styles.

No purple gradients, glowing orbs, decorative sparkle symbols, or bright multi-colour effects.

## Layout

Use an asymmetric two-column hero with a left editorial statement and a right, framed focus instrument. Later sections alternate between wide typographic statements, one large product panel, and a two-column download block. Avoid bento grids, three-card rows, and forced pricing-tier patterns.

## Typography

Use **Work Sans** for interface copy and **Source Serif 4** for the italic editorial emphasis. Use **IBM Plex Mono** only for small system labels and timer values. Do not use Inter, Geist, or a default browser stack as the primary voice.

## Signature elements

- A custom inline SVG eye mark with a calm blink-line animation.
- Black product panels with thin bone rules and one lime active line.
- A text animation in the hero that cycles through the phrases “look further”, “breathe slower”, and “come back clearer”.
- The supplied Blink logo image appears in the footer beside the text wordmark; it does not return to the top navigation.

## Motion

Motion should communicate focus, not decoration. The hero copy reveals once, the eye illustration blinks on a slow cadence, and the active timeline line draws in as it enters the viewport. Buttons only change contrast and border treatment on hover. Respect `prefers-reduced-motion` by disabling all non-essential movement.

## Content and accessibility

Keep the real Blink copy and 20-20-20 explanation. Use semantic headings, visible keyboard focus, sufficient text contrast, descriptive labels, and no icon-only controls without accessible names. The header will not show the product logo; it will use a simple text wordmark so the opening composition stays clean.

## Metadata

Use a project-specific title, description, canonical URL placeholder, Open Graph image metadata pointing to the supplied product identity asset, and a custom SVG favicon rather than a default Vite icon.
