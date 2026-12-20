# Local Indian Business Website Rules

Permanent rules for building local Indian business websites in this project.

## Stack

- **Framework:** Astro (static output) + TypeScript
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite` and `src/styles/global.css` with `@import "tailwindcss";`
- **Prohibited:** Never create `tailwind.config.js` or use Tailwind v3 syntax.

## Layout & Structure

- Always import `src/styles/global.css` inside `src/layouts/Layout.astro`.
- Keep components modular inside `src/components/`.
- Separate all business data into `src/data/site.ts` so text, prices, and phone numbers are easy to swap for new clients.

## Design Quality

- No generic SaaS purple/blue gradients.
- No Lorem Ipsum.
- No fake stock-looking feature grids.
- Design mobile-first with generous whitespace and strong typographic hierarchy (1 Google display font + 1 clean sans-serif).
- Maintain high contrast and tap-friendly buttons (minimum `44px` height).

## Indian Local Business Defaults

- Format prices in INR (`₹`).
- Use `+91` phone links and WhatsApp links (`https://wa.me/91XXXXXXXXXX?text=...`).
- Include a sticky mobile call/WhatsApp bar.
- Display clear opening hours.
- Add locality-focused SEO meta tags.
- Include embedded Google Maps placeholders.

## Compliance & Safety

- Never invent real doctor degrees, medical claims, or verified customer reviews unless explicitly provided.
- Clearly mark demonstration sites with a subtle top banner: `"Demo Website — Sample Concept"`.

## Verification

- After major edits, always run `npm run build` to verify zero TypeScript or Astro build errors before finishing.
