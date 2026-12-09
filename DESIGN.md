# Excelsior design system

## Surface identity

The landing page presents Excelsior as a student-focused Heritage Based Curriculum project agent. Its visual language pairs a high-energy cobalt field with a clear, light project folio. The rocket mark is a small brand signature; project structure provides the page's main evidence.

## Color

| Role | Token | Value |
| --- | --- | --- |
| Primary field and links | Blue | `#0000B8` |
| Main action | Orange | `#FF5E0E` |
| Headline highlight | Turquoise | `#40E0D0` |
| Small emphasis | Green | `#00FF40` |
| Main text on light surfaces | Black | `#000000` |
| Supporting text | Charcoal | `#353839` |
| Project folio | Soft white | `#F5F5F5` |
| Text on blue | White | `#FFFFFF` |

## Typography

Use the Geist Sans face already loaded by the app. Headlines use tight tracking and compact line height; descriptions use regular weight and comfortable leading. Stage labels and overlines use small uppercase text with moderate tracking.

## Components and layout

- Build page layouts with Tailwind CSS v4 utilities and use the configured shadcn `base-vega` components from `excelsior-app/components/ui` for shared controls and surfaces.
- Keep the landing page free of navigation links; center the wordmark in the header.
- Use the orange filled action with a visible keyboard focus ring.
- The project preview is one pale folio with a sample topic and a six-stage list, not a grid of equal cards.
- On mobile, move the sample topic above the full-width stage list.
- Prefer full-surface color, simple borders, and geometric circles for depth. Avoid decorative blur and glass effects.

## Motion and accessibility

Use a short lift on the primary action and smooth anchor scrolling. Respect reduced-motion settings. Keep body text legible, preserve strong contrast, and show a distinct focus outline.
