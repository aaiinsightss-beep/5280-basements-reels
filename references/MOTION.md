# Motion rules (copied in, standalone)

Copied 2026-12-08 from the editor's approved motion study (podcast-clip work, rules "4c/4d"), which the Ad 2 v2 review asked for ("take a look at the animation principles"), plus the general minimal style's motion rules. Only the parts that apply to these reels are here. Code: `template/src/v3/Caps.tsx` (`Rise`), `Cards.tsx`, `Checklist.tsx`, `k.tsx` (`E`, `ip`).

## 1. Text entrance (every caption word, heading, label)

Measured from the editor's After Effects references ("Slide Blur Up", "Smooth Color Slide Up", 30 fps):
- each word rises **0.45 em** from below, out of an **8 px blur** and an accent tint (gold here) into its own colour;
- one exponential ease `(1 − e^(−6.5p)) / (1 − e^(−6.5))` over **0.7 s (21 f)**, visually settled in ~0.35 s;
- staggered on the spoken words (lead −2 f, keyword −3 f);
- opacity reaches 1 at p ≈ 0.45.

Rejected: a slow rise with no blur over 1 s ("too slow"); a big blur with short travel ("too much blur"); per-letter flicker that swaps to a second copy ("tracking and effect change in one frame").

A full sentence builds word by word, never appears whole. One element per text for its whole life.

## 2. Settled things land on a soft spring, no blur

Cards, rows and headings that land on a still layout: opacity 0 → 1, rise 24–40 px, scale 0.90–0.94 → 1, on a spring, **no blur** (blur on a still card reads as a slideshow).

| Use | Spring (Remotion `config`) | Feel |
|---|---|---|
| Card / checklist land (`SOFT`) | stiffness 90–140, damping 15–17, mass 1 | 2–4 % overshoot, settled ~0.5 s |
| Highlight, pill, hover (`SNAP`) | stiffness 121–160, damping 15.8–20 | quick, 1–4 % overshoot |
| Pill / bar shape opening | stiffness 121, damping 15.8 | opens from its edge (`scaleX`) while its text rises |

## 3. Births and highlights

- **Land, don't pop.** In the delivered Ad 2 each card lands on the soft spring above; checklist rows appear on their spoken item and the card grows to fit. (v3 tried white cards "born from a gold dot"; the editor said the earlier dark-glass design was better and the animation still not good, so v4 went back to dark glass + spring landing.) Never a placeholder or empty slot before its word.
- **Highlight the item being said, while it is said:** it grows ~4–4.5 % and tints gold; it lets go on the **next** item's word. Never an outline ring, never a pulse, never the previous item staying lit, never a hover in a pause.
- **Even rhythm** for a set the speaker reads fast: land items at fixed steps (≤ 9–12 f) so the last one has rested ≥ 0.9 s before the cut; the highlight still follows the words.

## 4. Settle and cuts

- Nothing is still moving at a cut. Every card has landed and rested ≥ 0.9 s before it.
- Nothing in a caption arrives later than 0.8 s before the caption ends ("comes and goes too fast to settle").
- Any entrance due within 5–10 f of a cut moves onto the cut frame (the motion hides the join).
- Leave a finished state on screen ≥ 0.8 s before anything replaces it.

## 5. Camera and object moves

- Every scale or position move lasts **1.2–2 s**, slow → fast → slow (`E.io = bezier(.65,0,.35,1)`) or fast → slow (`E.expo = bezier(.16,1,.3,1)`). Half-second moves read as cheap.
- Motion blur follows the speed (zoom: `|Δscale| × 250`, max 3 px; objects: sub-frame trail copies, `Trail` in `fx.tsx`).
- The only fast move is the opening zoom-out (16 f), because it rides the blur-in.

## 6. Eases (from `k.tsx`)

| Name | Bezier | Use |
|---|---|---|
| `expo` | .16, 1, .3, 1 | fast start, long landing: opening zoom, entrances |
| `quart` | .25, 1, .5, 1 | blur-in clearing |
| `cubic` | .33, 1, .68, 1 | small fades |
| `io` | .65, 0, .35, 1 | slow → fast → slow zooms, icon draw-on |
| `back` | .34, 1.4, .64, 1 | ~5 % overshoot (rarely: springs are preferred) |
