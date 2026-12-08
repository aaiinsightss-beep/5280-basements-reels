# Caption Layout Editor

On Ad 2 the captions were rejected twice while Claude guessed the layout. The fix that got approved: a one-page HTML editor where the editor places every caption on a clean frame of the video, then exports a JSON that the render follows 1:1.

## 1. Make the page

1. `new_project.ps1` has copied `caption-editor/gen_data.py` into `<project>\caption-editor\`. Edit that copy.
2. At the top, set `REEL` (e.g. `5280 Ad 3`), `SLUG` (`5280-ad3`), `CUTS` (cut times in s) and `AR` (A-roll spans, the same list as `AR` in `src/v3/Caps.tsx`).
3. Replace the Ad 2 group list with this reel's groups, using the helpers:
   - `stack(s, e, top=(w0, w1), hero=('keyword', wi), sub=(w0, w1), size, anim)` — lead line / keyword / trailing line (word indexes from `src/words.ts`);
   - `grp(s, e, 'pill' | 'bar' | 'single', [elements], anim)` for the emphasis devices (copy the Ad 2 calls).
   - Start positions come from the helpers' defaults; move them toward STYLE.md §3 if you like, the editor will adjust anyway.
4. Run `python gen_data.py <project dir> [review.json]`. It grabs a clean still per group (from `public/video.mp4`, captions are not in it), attaches review notes and their red boxes to the group on screen at that time, and writes `<project>\<REEL> - Caption Layout Editor.html` (self-contained, open it in any browser).

## 2. What the editor does in it

Dark minimal UI: a timeline of all groups; drag, corner-resize, snap guides, font / weight / size / tracking / colour / case / shape (none, pill, bar) per element; red review guides; undo/redo; click outside or Esc to deselect. Work is saved in the browser (`localStorage`, key `cap-layout-<slug>-v1`), so reopening the same file keeps it.

**Templates** (Templates menu): a saved typography design applies to any group. Format (see the `BUILTIN` comment in `index.html`): slots in reading order, one hero, each line tied to the hero or the previous line by edges `[myEdge, refEdge, px]`. When the editor sends a design to save as a template, add it as a `BUILTIN` entry (then `python build_html.py <project> "<REEL>" <slug>`), or give them JSON for Templates > Import.

**Export JSON** downloads `<slug>-caption-layout.json`.

## 3. JSON format

```jsonc
{
  "version": 1,
  "global": {"goldTop": "#F8E2BC", "gold": "#E8C38B", "goldDeep": "#C29256",
             "boxTop": "#F8E2BC", "box": "#E8C38B", "boxDeep": "#D2A468",
             "shadow": 0.6, "glow": 1, "sheen": 0.3},
  "captions": [
    {"id": 6, "s": 7.3, "e": 8.967, "anim": "up",            // up | left | flick (flick renders as up)
     "els": [
       {"role": "lead", "text": "if you're in the", "words": [26, 29],
        "font": "Inter Tight", "weight": 400, "size": 66, "track": -0.04,
        "color": "white", "case": "none", "box": "none",
        "anchor": "left", "x": 228, "y": 1070},
       {"role": "hero", "text": "Denver Metro", "words": [30, 30], "color": "gold",
        "size": 150, "weight": 600, "anchor": "center", "x": 540, "y": 1135, "...": "..."}
     ]}
  ]
}
```
- `x` is the left, centre or right edge by `anchor`; `y` is the vertical centre; line-height 1.
- `color`: `white`, `gold` (fill + sweep + glow), `navy`, `cream`, or a hex. `box`: `none`, `pill`, `bar` (champagne shape, navy text).
- `words`: first and last word index the element says; each word rises on its own onset when the text still has that many words.
- Group `s` / `e` and order are authoritative. Extra keys (`notes`, `bgT`, `touched`, `aroll`, `kind`) are editor data.

## 4. Build from the JSON

1. Save the export as `<project>\out\caption-layout_vN.json`.
2. Write `src/v3/layout.ts`: `export const LAYOUT = { global, captions }` with the editor-only keys dropped (the Ad 2 file shows the exact shape).
3. `Caps.tsx` renders it with the editor's own CSS (`GOLD`, `GOLD_FILTER`, `WHITE_SHADOW`), so the render matches what the editor saw. Do not change positions, sizes or styles.
4. Stills of 3–4 groups next to the same groups in the editor before rendering.

`scripts/declutter.py <in.json> <out.json> <group ids>` moves a white line vertically off its keyword using Inter Tight metrics, **only in the groups you name** (the ones a note flags). Running it over the whole file is what broke v4.
