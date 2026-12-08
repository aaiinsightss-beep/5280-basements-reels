# The delivered look (5280 AD 2)

Every number here is read from the delivered render and its source (`examples/5280-ad2/`, `template/src/`). The editor's notes on a new reel win over this file.

## 1. Frame and layers

1080×1920, 30 fps. The cut, b-roll and the editor's grade are baked into `public/video.mp4` (the editor's Premiere export). Remotion adds, bottom to top:

| # | Layer | Detail |
|---|---|---|
| 1 | Video | eased zoom per A-roll shot, blur re-entries, Difference-flash filter on 2 cuts |
| 2 | Low shade | `linear-gradient(180deg, 0 → 0 at 48 %, .30 at 72 %, .42 at 100 %)` black: keeps chest captions readable in bright rooms |
| 3 | Difference blocks | one burst of 2 blocks, ~8 f, on an A-roll keyword ("dead time") |
| 4 | Scrim | soft dark ellipse (75 % × 20 %, .38 → 0) behind centred b-roll captions, only on b-roll without cards |
| 5 | Captions | from the layout JSON |
| 6 | Cards / checklist | list moments over b-roll |
| 7 | Follow overlay | client's Instagram follow card, last ~5 s |
| 8 | Film | grain opacity .14, vignette .28 (light: this is real footage, not a designed scene) |

Rhythm of Ad 2 (51.3 s): A-roll ≈ 40 % of the runtime in 7 spans; b-roll shots 0.6–2.4 s; 29 caption groups (one every ~1.6 s).

## 2. Palette

| Role | Value |
|---|---|
| Keyword fill | gradient `#F8E2BC` (top) → `#E8C38B` (40 %) → mix (78 %) → `#C29256` (bottom), plus a static white sweep band at 120° (0 → .30 at 42–58 % → 0) |
| Pill / bar fill | `#F8E2BC → #E8C38B 45 % → #D2A468` |
| Text on pills, bars, chips | slate navy `#233D48` |
| Thin lines | white `#FFFFFF` |
| Cards | dark glass `linear-gradient(165deg, rgba(44,52,56,.86–.88), rgba(12,14,16,.92–.93))` |
| Highlight glow | `rgba(232,195,139, …)` (the keyword colour) |

Source: the 5280 logo (champagne house mark on slate) and their website. Instagram: `@5280basements_renovationsllc`.

## 3. Captions

Font: **Inter Tight** only. Lead lines weight 400, tracking −0.04 em. Keywords weight 600, tracking −0.058 em. Line-height 1; `y` is the vertical centre of the text box; `x` is the left, centre or right edge by `anchor`.

### A-roll (Raul on camera) — on the chest, over the shirt logo
| Element | Size | Anchor / position |
|---|---|---|
| Lead line above | 59–70 px | left edge, y ≈ 1062–1082 (starts near the keyword's left edge) |
| Keyword | 108–190 px | centre (540, 1135) |
| Trailing line below | 62–70 px | right edge (≈ 860–936), y ≈ 1222–1244 (ends on the keyword's right edge) |

### B-roll — centred block
| Element | Size | Anchor / position |
|---|---|---|
| Lead line above | 55–70 px | left or centre, y ≈ 864–903 |
| Keyword | 137–230 px | centre (540, 960) |
| Trailing line below | 62 px | right edge, y ≈ 1044–1058 |

### Emphasis devices (3–4 per reel)
| Device | Recipe | Ad 2 uses |
|---|---|---|
| Caps lines + pill | two caps lines 76 px / 600 (left at x 84–246, y 912 and 1008), the keyword in a champagne pill on line 2, navy text | "about the PRICE", "to the NEXT", "to keep things MOVING" |
| Bar | thin line at y 868, keyword `! WORD !` 104 px / 700 on a champagne bar, navy text, centred y 978 | "! SHOW UP !", "! DONE !" |
| Solo bold line | white 96 px / 700, centred, no shape, just the rise | "as soon as possible" |
| Giant keyword | 230 px | "normal" |

Rules: one gold keyword per group; a two-word keyword stays on one line; white lines never touch the keyword (clear air ≥ ¼ of the line size); nothing on the face; every element inside x 60–1020.

Shadows (shadow strength 0.6, glow 1):
- keyword: `drop-shadow(0 3px 5px rgba(0,0,0,.55)) drop-shadow(0 8px 26px rgba(0,0,0,.55)) drop-shadow(0 0 14px gold@.30) drop-shadow(0 0 60px gold@.16)`
- white lines: `text-shadow: 0 2px 4px rgba(0,0,0,.6), 0 6px 26px rgba(0,0,0,.6), 0 0 18px rgba(255,255,255,.12)`
- the gold fill has invisible padding `0.22em 0.1em 0.32em` (cancelled by a negative margin) so no glyph is clipped.

### Caption motion
- Each word rises 0.45 em from below out of an 8 px blur (lead words start gold-tinted and settle white) on `(1 − e^(−6.5p)) / (1 − e^(−6.5))` over 21 f; visually settled in ~0.35 s.
- Lead words at their spoken onset −2 f, keyword −3 f. Anything due within 8 f of the caption start appears on the start (= the cut). Nothing arrives later than 24 f before the caption ends.
- `anim: "left"` keywords slide in from the right (0.6 em) instead of rising. `"flick"` is kept in the JSON for history but renders as a rise (the flicker swap was removed in v3).
- Pills and bars open from their edge on a spring (stiffness 121, damping 15.8) while the text rises in.
- No exit animations: a caption is cut off by the next caption or the cut.

## 4. Camera and transitions

- **Opening:** zoom out 1.22 → 1.0 in 16 f on an expo ease, landing exactly as the 26 px blur-in clears; then a slight push (→ 1.06 over 40 f) on the next keyword.
- **Every A-roll shot:** one or two slow eased zooms (1.0 ↔ 1.08–1.12 over 38–60 f, slow → fast → slow), motion blur from the zoom speed (max 3 px). No punch crops.
- **Blur re-entries:** on every 3rd–4th return to A-roll (Ad 2: 0, 24.4, 46.43 s), 10 f, blur 26 → 0 + 4 % scale.
- **Difference flash:** 6 f (dark → negative → dark), starting 3 f before the cut, on 2 big cuts (hook → first b-roll; into "that's not how we do things").
- **Difference blocks:** at most one accent burst per reel (2 blocks, cream-green `#E8F0D4`, Difference mode, 3–5 f each).
- Everything else is a hard cut (the b-roll rhythm carries the energy).

## 5. Graphics for spoken lists

Both live over b-roll, centred at y 960, with **no dimming and no backdrop blur**.

### Icon card grid (picked by the editor from three options; `Cards variant="grid"`)
- Heading: caps, 38 px / 600, tracking 0.2 em, white with glow ("THE ENTIRE PROJECT").
- 2 × 2 cards, 400 × 290 px, gap 26, radius 40, dark glass, 2 px border white@.16.
- Inside: white line icon 104 px (stroke 1.7), label 56 px / 600 white.
- Motion: cards land in an even rhythm (first 3 f after the cut, then every ≤ 9 f) on a soft spring (stiffness 140, damping 17): opacity, 40 px rise, scale 0.9 → 1, no blur. The card being said gets a gold border and glow, its icon and label turn gold, it grows 4 %; it lets go when the next item is said. All four have rested ~0.9 s before the cut.
- Icons are **static** (drawn-on icons need more than the 2.4 s this moment had).
- Alternatives kept in `Cards.tsx`: `grid-bw` (neutral black glass, white glow), `chips` (stacked white pills with gold icon discs), `row` (four square cards in a row).

### Checklist (`Checklist`)
- One dark-glass card 860 px wide, radius 36, header in caps 30 px white@.72 ("IF YOU'RE LOOKING TO").
- The card lands on a soft spring (stiffness 90, damping 15) with just the header; each row appears on its spoken item (−6 f) and the card grows to fit it.
- Row: 58 px rounded box that fills champagne and draws a navy tick; text 60 px / 500 rising word by word.
- A champagne highlight springs to the row being said; a thin gold rail joins the ticked boxes; the spoken row's text cross-fades to gold.

## 6. Follow overlay (end)

The client's `5280 Instagram Follow Overlay.mov` (ProRes 4444 with alpha, 4.2 s) plays from the "follow us" cut, moved down 480 px so it sits under the chest captions. The file fades itself out at its frames 115–122; instead, frame 114 ("Following") is held as a PNG until the last frame.

## 7. Never

Lower-third name tags · Anton / condensed caps captions · per-letter flicker swaps · captions 2–4 f off a cut · white lines touching the keyword · text on Raul's face · frosted glass or dimming over b-roll · checkmark-rail "UI kit" cards · drawn-on icons in a short moment · cards still moving at the cut · random sound on card animations · sending a review render as a file.
