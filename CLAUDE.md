# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

3D restaurant website for **Tulsi Family Food Junction** — a pure vegetarian family restaurant in Kopargaon, Maharashtra (near Shirdi). **Vanilla HTML + CSS + JS only. No frameworks, no bundlers, no build step.**

## Dev Server

```bash
npx serve .
# Open http://localhost:3000
```

## File Structure

```
tulsi-restaurant/
├── index.html
├── css/style.css
├── js/three-scene.js   # Three.js scene only (particles, TorusKnot, orbiting spheres)
└── js/app.js           # All other JS (cursor, scroll, animations, menu tabs)
```

## Script Load Order (end of `<body>`)

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
<script src="js/three-scene.js"></script>
<script src="js/app.js"></script>
```

`three-scene.js` must load before `app.js` since `app.js` may reference globals set by the scene.

## Architecture

### three-scene.js
Owns the full-viewport Three.js canvas behind the hero section. Exports nothing — sets up its own `requestAnimationFrame` loop. Contains:
- 800 floating particles (gold `#C9A84C`, crimson `#8B1A1A`, cream `#F5EDD8`)
- Central `TorusKnot` with gold Phong material, slow rotation
- Wireframe sphere enclosing the TorusKnot at low opacity
- 6 small orbiting spheres at varied radii and angular speeds
- 3 point lights: gold, crimson, green
- Mouse parallax: `mousemove` listener shifts camera position subtly

### app.js
Everything else. Key responsibilities:
- **Cursor**: custom dot + lagging ring cursor (`mousemove` listener, GSAP for ring lag)
- **Loader**: fades out after 2.5s, triggers hero staggered entrance via GSAP timeline
- **Smooth scroll**: Lenis instance ticked inside GSAP `ticker`, connected to `ScrollTrigger.update()`
- **Menu tabs**: click handler swaps active category, GSAP animates cards out/in
- **Stats counter**: `ScrollTrigger` fires count-up animation when stats bar enters viewport
- **Specials marquee**: GSAP infinite horizontal scroll loop
- **Section reveals**: `ScrollTrigger` fade-up on all `.section-title` elements

## Design Tokens

| Token | Value |
|-------|-------|
| Charcoal (bg) | `#1A1208` |
| Gold (accent) | `#C9A84C` |
| Crimson | `#8B1A1A` |
| Cream (text) | `#F5EDD8` |

Fonts from Google Fonts: **Playfair Display** (headings), **Cormorant Garamond** (body), **Josefin Sans** (labels/badges).

## Page Sections

1. **Loader** — Gold "🌿 TULSI" text + animated progress bar, fades out after 2.5s
2. **Nav** — Fixed; logo left, links right, "Reserve Table" CTA button
3. **Hero** — Full viewport; Three.js canvas as background; headline, 2 CTA buttons, Zomato 4.2★ badge
4. **Stats Bar** — Count-up: 50+ Menu Items · 15+ Years · 500+ Families Daily · 100% Pure Veg
5. **Menu** — Tab filter (Mains / Rice / Breads / Starters / Drinks), card grid with emoji + name + description + price
6. **About** — Two-column: restaurant story + highlights (left), small Three.js canvas (right)
7. **Specials** — Infinite marquee of dish names + 3 featured dish cards
8. **Contact** — Address, hours, phone + Google Maps iframe for Kopargaon
9. **Footer** — Brand, nav links, tagline, copyright

## Restaurant Content

**Address**: Khandak Nala, Kopargaon, Maharashtra 423601 · **Hours**: 8:00 AM – 11:00 PM, All Days · **Tagline**: Pure Veg · Pure Taste · Pure Love

### Menu Items

| Category | Items |
|----------|-------|
| Mains | Maratha Masala Sabzi ₹180, Kolhapuri Mixed Veg ₹200, Paneer Mirch Masala ₹220, Shahi Paneer ₹240, Matar Paneer ₹200, Chana Masala ₹160, Kaju Curry ₹250, Sev Bhaji ₹150, Handi Veg ₹210 |
| Rice | Veg Biryani ₹220, Jeera Rice ₹120, Steamed Rice ₹80 |
| Breads | Chapati ₹15, Butter Chapati ₹20, Butter Naan ₹40 |
| Starters | Samosa ₹30, Paneer Tikka ₹180, Aloo Tikki ₹60, Misal Pav ₹90, Pav Bhaji ₹100 |
| Drinks | Mango Lassi ₹80, Sweet Lassi ₹60, Masala Chaas ₹40, Lime Soda ₹50 |
