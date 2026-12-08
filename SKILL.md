---
name: 5280-basements-reels
description: Edit vertical ad / organic reels for the client 5280 Basements & Renovations (Denver basement contractor; presenter Raul talking to camera, b-roll of basement jobs) in the house style delivered on "5280 AD 2" - brand champagne-gold keywords with a navy accent, big two-tier Inter Tight captions on the chest (A-roll) or centred (b-roll), dark-glass icon card grid and checklist for spoken lists, eased zooms, Difference flashes, film grain, Instagram follow overlay held to the end, sound design delivered as separate SFX and music stems under a voice-only video. Pipeline: Premiere cut rebuilt from the Frame.io recording -> word transcript -> caption layout (start layout + the HTML Caption Layout Editor the editor lays out themselves) -> Remotion overlay -> review rounds -> stems. Use whenever the editor brings a 5280 Basements reel, mentions "5280", "Raul", "5280 Ad N", "basements reel", or asks to edit "like Ad 2". Standalone: never reads or writes another skill's files.
---

# 5280 Basements Reels

This skill makes finished 1080×1920 / 30 fps reels for **5280 Basements & Renovations LLC** in the look the client received on **5280 AD 2** (`E:\Noel chodna 3\Ad v2\Export\5280 AD 2 v2.mp4`).

It started from a general "premium minimal" editing style, but that style's first draft (v1) was rejected in many places. Everything here is what survived **five review rounds** and went to the client. `references/REVISIONS.md` lists every note and the rule it became.

**Standalone.** Everything this skill needs is inside this folder: the Remotion template, scripts, the caption editor and the copied motion, finish and sound rules. Never open, run or edit another skill's files. If a future reel needs something from another skill, copy it into this folder first (with a line in `references/REVISIONS.md` saying where it came from) and use the copy.

**Order of authority:** the editor's notes on the current reel → §3 Hard rules below → `references/STYLE.md` → the other references → the Ad 2 example in `examples/5280-ad2/`.

---

## 1. Read first (every reel)

| File | What it holds |
|---|---|
| `references/STYLE.md` | The delivered look in numbers: palette, type sizes, caption positions, cards, checklist, camera, transitions, finish |
| `references/REVISIONS.md` | v1 → delivered: every review note across five rounds and what changed. **Read before designing anything.** |
| `references/MOTION.md` | Text rise, springs, card births, highlights, settle rules (copied in from the approved motion study) |
| `references/CAPTION_EDITOR.md` | How the editor lays out captions themselves, the JSON format, how it becomes the render |
| `references/FOOTAGE.md` | Cutting from the Frame.io recording, b-roll rules, the saved footage analysis, Premiere bridge quirks |
| `references/SOUND.md` | Sound kit, which sound on which event, levels, the stems delivery |

## 2. Places on this PC

| What | Where |
|---|---|
| Client footage | `E:\Noel chodna 3\` — `FOOTAGE\C00xx.MP4` (A-roll, Raul), `BROLL\FX3_BROLL.mp4` (most b-roll), `TRUCK BROLL\` |
| Saved footage analysis | `E:\Noel chodna 3\_analysis\` (`README.md`, `BROLL_CATALOG.md`): reuse it, never re-analyse |
| Client assets | `E:\Noel chodna 3\Ad v2\Assets\` (music bed), `Ad v2\5280 Instagram Follow Overlay.mov` |
| Work folder | `D:\minimal-work\` — projects in `edits\<name>\`, temp in `tmp\`, sound kit in `sfx\` |
| Delivered Ad 2 project | `D:\minimal-work\edits\5280-ad2\` |
| Deliveries | `E:\Noel chodna 3\Ad vN\Export\` |
| Review pages | Xtrox: `python "$env:USERPROFILE\.claude\xtrox_win.py"`; Vibemotion review: `E:\Frame io for vibemotion\` (notes in `reviews\<name>\<date>\review.json`) |

Tools: `ffmpeg`/`ffprobe`, Node 20+, Python 3.12 with `faster_whisper`, Premiere Pro through the MCP bridge (cut stage only).

## 3. Hard rules (from the Ad 2 reviews)

1. **Fix only what is flagged.** A note on one frame changes that frame only. If the same issue seems to exist elsewhere, list those spots and ask. Never re-space, re-style or re-time the whole video for a one-spot note. (Ad 2 v4: 29 captions re-spaced for a note on f321 — the editor was upset.)
2. **The editor's caption layout is their design.** When they have laid captions out in the Caption Layout Editor, build them 1:1 from their JSON with the editor's own CSS. Never "improve" positions, sizes or spacing unasked.
3. **Cut from the Frame.io recording only**, never from cuts in an older Premiere project. First pass = A-roll + b-roll + dialogue; no graphics until asked.
4. **Brand colours, not the generic gold:** keyword champagne `#E8C38B` (gradient `#F8E2BC → #E8C38B → #C29256`), slate navy `#233D48` for text on pills/bars. No lower-third name tag.
5. **Captions sit on cuts.** No caption starts or ends 2–4 frames off a cut: snap any edge within 0.3 s onto the cut; its first words appear on the cut frame.
6. **Readable first.** Thin lines ≥ 60 px, keywords 108–230 px, every text with a soft two-layer dark shadow; a soft dark pool behind captions on bright b-roll. A white line never touches or crowds its keyword.
7. **One element per text for its whole life.** No per-letter flicker that swaps to a second copy (tracking and glow jump in one frame). Words rise in on the measured curve (MOTION.md).
8. **Everything settles.** Nothing in a caption arrives later than 0.8 s before it ends; every card/row has landed and rested ≥ 0.9 s before the cut.
9. **Graphics never dim or blur the b-roll.** Opaque dark-glass cards, no backdrop blur, no darkening layer.
10. **Lists = the dark-glass designs** (2×2 icon card grid, growing checklist). Static icons when the list is on screen under 3 s. Offer 2–3 options as a side-by-side preview when a list moment is new.
11. **Sound: one sound per landing, on the exact frame.** Even rhythm for repeated items. Deliver SFX and music as separate stems; the editor mixes.
12. **Deliver review renders as a review link**, never as a file. The final delivery is files in `Export\` (voice-only video + two WAVs).

## 4. Workflow

Ask nothing that sensible defaults answer. One batched question at most per checkpoint.

### Step 1 — The cut (Premiere)
1. Read `references/FOOTAGE.md` and `E:\Noel chodna 3\_analysis\README.md`.
2. Rebuild the cut from the Frame.io screen recording: match each shot to its A-roll take (body/hands frame match + Whisper words) and b-roll source (`BROLL_CATALOG.md`). Build a **new** sequence through the Premiere bridge. A-roll + b-roll + dialogue only.
3. B-roll: no still shots (motion 8–20), sets of several short shots instead of one long shot, never cut back to the face mid-thought where the editor asked for b-roll. Update the catalog's "already used" list.
4. The editor tightens the sequence and adds their adjustment layers / Lumetri, then exports it; that export is the picture the overlay goes on.

### Step 2 — Project + words
```powershell
& "$HOME\.claude\skills\5280-basements-reels\scripts\new_project.ps1" -Name 5280-adN -Video "<editor's export.mp4>"
python "$HOME\.claude\skills\5280-basements-reels\scripts\transcribe.py" "D:\minimal-work\edits\5280-adN\public\video.mp4" "D:\minimal-work\edits\5280-adN\cut"
python "$HOME\.claude\skills\5280-basements-reels\scripts\words_ts.py" "D:\minimal-work\edits\5280-adN\cut\words.json" "D:\minimal-work\edits\5280-adN"
```
Fix misheard words in `src/words.ts` (e.g. "rough ends" → "rough-ins"). Find the cuts:
```powershell
ffmpeg -i public\video.mp4 -vf "select='gt(scene,0.3)',showinfo" -f null - 2>&1 | Select-String pts_time
```
Write the cut list and the A-roll spans (`AR`) — every later step reads them.

### Step 3 — Caption start layout + Caption Layout Editor
1. Group the words (one gold keyword per group; groups snap to cuts; 1–2.4 s each). Keyword = the last stressed content word; a two-word keyword stays on one line.
2. Lay each group out with the Ad 2 positions (`references/STYLE.md` §3): A-roll = lead left-anchored at y≈1070, keyword centred at (540, 1135), trailing line right-anchored at y≈1225; b-roll = centred block around y 960. Pills/bars for 3–4 emphasis moments.
3. In `<project>\caption-editor\gen_data.py` (copied there by `new_project.ps1`) write REEL/SLUG, CUTS, AR and the group list, then run `python caption-editor\gen_data.py .`. It writes `<project>\<Reel> - Caption Layout Editor.html`.
4. Send the editor page with one line: "Captions are laid out — move anything you want and Export JSON, or say go." Build from their JSON when it comes (CAPTION_EDITOR.md); otherwise from your layout.

### Step 4 — Graphics
For each spoken list (3–4 short items): icon card grid or checklist (STYLE.md §5). Pick icons that match the words (line icons, one family). If a list moment is new, render the options side by side (`template/preview_cards.ps1`) and let the editor pick.

### Step 5 — Overlay build (Remotion)
Edit only the per-reel values listed at the top of `template/src/Main.tsx`: A-roll zooms (opening zoom-out 1.22 → 1.0 in 16 f landing with the blur-in; each A-roll shot a slow 1.2–2 s eased zoom), blur re-entries on every 3rd–4th A-roll return, 2 Difference flashes on big cuts, at most one Difference-block accent, cards, checklist, the follow overlay from the "follow us" cut (moved down 480 px, last frame held to the end).

### Step 6 — QA
```powershell
cd D:\minimal-work\edits\5280-adN; $env:TEMP='D:\minimal-work\tmp'; $env:TMP=$env:TEMP
npx tsc --noEmit -p .; npx remotion bundle src/index.ts --out-dir build --log=error
.\stills.ps1 <a frame 3 f after each caption start, mid-card, mid-checklist, last frame>
```
Look at `out\sheet.jpg`: nothing on the face, nothing clipped, keyword not crowded, cards fully landed before cuts. Check 2–3 frames before each caption that nothing shows early.

### Step 7 — Render + review
Render `out\<name>_vN.mp4`, register it on the review page, send the link plus 3–5 lines (what changed, what to check). Read notes from `review.json`, open every snapshot and attached picture, apply each note **to its spot only** (§3.1), write `out\CHANGES_vN.md` (one row per note), render vN+1 to the same page.

### Step 8 — Sound
Ask once: "Will you do the SFX yourself, or should I?" If Claude: rewrite `CUES` in the project's `mix.py` from this reel's events (SOUND.md), mix a review version, then make the stems. You cannot hear: ask the editor to play it through.

### Step 9 — Final delivery
```powershell
.\render_final.ps1 -Frames <total frames> -Name 5280-adN
python stems.py "E:\Noel chodna 3\Ad vN\Export" "5280 Ad N" <total frames>
```
Put `out\<name>_final_voice.mp4` in `Export\` as `5280 Ad N - Final (voice only).mp4` next to `5280 Ad N - SFX.wav` and `- Music.wav`, all starting at 0:00. The editor mixes them and exports the client file (`5280 AD N vX.mp4`).

## 5. Files in this skill

- `template/` — the delivered Ad 2 overlay project (Remotion 4.0.529): `src/Main.tsx` (layer order + per-reel values), `src/v3/Caps.tsx` (captions from the layout), `k.tsx` (fonts, eases, gold fill, shadows), `fx.tsx` (Difference flash, blocks, film), `Cards.tsx` (grid / grid-bw / chips / row), `Checklist.tsx` (+ icon paths), `layout.ts`, `stills.ps1`, `render_final.ps1`.
- `caption-editor/` — the Caption Layout Editor (`index.html`), its data builder `gen_data.py` and `build_html.py`.
- `scripts/` — `new_project.ps1`, `transcribe.py`, `words_ts.py`, `declutter.py` (moves a white line off its keyword, only when asked), `mix.py`, `stems.py`.
- `examples/5280-ad2/` — the delivered Ad 2: final caption layout JSON, words, `Main.tsx`, cue list.
- `docs/img/` — diagrams used by `README.md`.

## 6. Learning from a new reel

After each reel, add the editor's notes and what they became to `references/REVISIONS.md` (dated), and fold any lasting rule into §3 or STYLE.md. Ask before changing a rule the editor did not state.
